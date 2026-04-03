import { AccountDetailView } from "../../components/AccountDetailView";
import { AccountListView } from "../../components/AccountListView";
import { MainView } from "../../components/MainView";
import { CookieService } from "../../lib/CookieService";
import { AppStore, type AppState } from "../../lib/AppStore";
import { HttpClient } from "../../lib/HttpClient";
import { StorageService } from "../../lib/StorageService";
import { AuthService, RedirectStartedError } from "../../services/AuthService";
import { GoogleAdsService, type GoogleAdsAccount } from "../../services/GoogleAdsService";
import { I18nService } from "../../services/I18nService";
import { LegalService } from "../../services/LegalService";
import { SeoService } from "../../services/SeoService";
import { ThemeService } from "../../services/ThemeService";
import type { AppLanguage, MessageTranslations } from "../../types/i18n";
import type { LegalDocumentKey } from "../../types/legal";
import type { AppTheme } from "../../types/theme";
import type { TutorialStep } from "../../types/tutorial";
import { appConfig } from "../../utils/appConfig";
import { resolveLocalizedError } from "../../utils/errorMapper";
import { createMockAccounts, createMockCampaigns } from "../../utils/mockData";
import { useGuidedTutorial } from "./useGuidedTutorial";

interface AppController {
  start(): void;
}

class AdsAuthController implements AppController {
  private readonly store = new AppStore();
  private readonly storage = new StorageService();
  private readonly cookies = new CookieService();
  private readonly authService = new AuthService();
  private readonly themeService = new ThemeService();
  private readonly tutorial = useGuidedTutorial();
  private readonly i18n: I18nService;
  private readonly legalService = new LegalService();
  private readonly seoService: SeoService;
  private readonly mainView = new MainView();
  private readonly accountListView = new AccountListView();
  private readonly accountDetailView = new AccountDetailView();
  private readonly googleAdsService = new GoogleAdsService(
    new HttpClient(),
    () => ({
      accessToken: this.store.getState().accessToken ?? "",
      developerToken: this.mainView.getDeveloperToken(),
      managerCustomerId: this.mainView.getManagerCustomerId(),
    }),
    {
      baseUrl: appConfig.googleAdsApiBaseUrl,
    },
  );
  private readonly mountPoint: HTMLElement;
  private currentTheme: AppTheme;

  constructor(mountPoint: HTMLElement) {
    this.mountPoint = mountPoint;
    this.i18n = new I18nService(this.resolveInitialLanguage());
    this.seoService = new SeoService(document, {
      siteUrl: appConfig.siteUrl,
      defaultImagePath: "/favicon.svg",
    });
    this.currentTheme = this.resolveInitialTheme();
  }

  public start(): void {
    this.mountViews();
    this.bindStore();
    this.bindActions();
    this.hydrateSession();
    this.startTutorialOnWindowLoad();
  }

  private mountViews(): void {
    this.mainView.attachAccountList(this.accountListView.getElement());
    this.mainView.attachAccountDetails(this.accountDetailView.getElement());
    this.mainView.mount(this.mountPoint);
    this.mainView.showForm();
    this.mainView.setRedirectUri(this.authService.getCurrentPageRedirectUri());
    this.mainView.setLanguageOptions(this.i18n.getLanguageOptions());
    this.mainView.setLanguage(this.i18n.getLanguage());
    this.mainView.setTheme(this.currentTheme);
    this.applyLanguage();
    this.applyLegalContent();
    this.themeService.applyTheme(this.currentTheme);
  }

  private bindStore(): void {
    this.store.subscribe((state) => {
      this.render(state);
    });
  }

  private bindActions(): void {
    this.mainView.onLogin(() => {
      void this.handleLogin();
    });
    this.mainView.onLogout(() => {
      void this.handleLogout();
    });
    this.mainView.onFetchAccounts(() => {
      void this.handleFetchAccounts();
    });
    this.mainView.onLanguageChange((language) => {
      this.handleLanguageChange(language);
    });
    this.mainView.onThemeToggle(() => {
      this.handleThemeToggle();
    });
    this.mainView.onOpenLegalDocument((documentKey) => {
      this.handleOpenLegalDocument(documentKey);
    });
    this.mainView.onCloseLegalDocument(() => {
      this.mainView.hideLegalDocument();
    });

    this.accountListView.onSelectAccount((account) => {
      void this.handleAccountSelection(account);
    });
    this.accountListView.onBack(() => {
      this.mainView.showForm();
      this.store.setSelectedAccount(null);
      this.store.setCampaigns([]);
    });

    this.accountDetailView.onBack(() => {
      this.mainView.showAccounts();
    });
  }

  private render(state: AppState): void {
    const translations = this.i18n.getTranslations();
    const isConnected = Boolean(state.accessToken);

    this.mainView.setAccessToken(state.accessToken ?? "");
    this.mainView.setLoginConnected(isConnected);
    this.mainView.setLogoutVisible(isConnected);
    this.mainView.setFetchButtonEnabled(isConnected);
    this.mainView.setDashboardStats({
      isConnected,
      accountCount: state.accounts.length,
      campaignCount: state.campaigns.length,
      selectedAccountName: state.selectedAccount?.name || translations.accountList.unknownAccountName,
    });
    this.mainView.setLoading(state.isLoading, state.loadingText);
    this.mainView.showError(state.errorMessage);

    this.accountListView.render(state.accounts);
    this.accountDetailView.renderCampaigns(state.campaigns);
    if (state.selectedAccount) {
      this.accountDetailView.setAccount(state.selectedAccount);
    }

    this.syncSeo(state);
  }

  private hydrateSession(): void {
    const tokenFromHash = this.authService.consumeTokenFromUrlHash();
    if (tokenFromHash) {
      this.storage.set(appConfig.tokenStorageKey, tokenFromHash, {
        ttlMs: appConfig.tokenTtlMs,
      });
      this.store.setAccessToken(tokenFromHash);
      return;
    }

    const savedToken = this.storage.get(appConfig.tokenStorageKey);
    if (savedToken) {
      this.store.setAccessToken(savedToken);
    }
  }

  private async handleLogin(): Promise<void> {
    const messages = this.messages;
    this.store.setErrorMessage(null);

    const { clientId, redirectUri } = this.mainView.getAuthFormValues();
    if (!clientId) {
      this.store.setErrorMessage(messages.errorClientIdRequired);
      return;
    }
    if (!redirectUri) {
      this.store.setErrorMessage(messages.errorRedirectRequired);
      return;
    }

    this.store.setLoading(true, messages.loadingLogin);
    try {
      const token = await this.authService.login({
        clientId,
        redirectUri,
        scope: appConfig.oauthScope,
      });
      this.storage.set(appConfig.tokenStorageKey, token, {
        ttlMs: appConfig.tokenTtlMs,
      });
      this.store.setAccessToken(token);
    } catch (error) {
      if (!(error instanceof RedirectStartedError)) {
        this.store.setErrorMessage(this.toErrorMessage(error));
      }
    } finally {
      this.store.setLoading(false, messages.loadingDefault);
    }
  }

  private async handleLogout(): Promise<void> {
    const token = this.store.getState().accessToken;
    if (!token) {
      return;
    }

    const messages = this.messages;
    this.store.setErrorMessage(null);
    this.store.setLoading(true, messages.loadingLogout);

    try {
      await this.authService.revokeAccessToken(token);
    } catch (error) {
      this.store.setErrorMessage(
        this.i18n.format(messages.errorLogoutWarning, {
          error: this.toErrorMessage(error),
        }),
      );
    } finally {
      this.storage.remove(appConfig.tokenStorageKey);
      this.store.setAccessToken(null);
      this.store.setAccounts([]);
      this.store.setSelectedAccount(null);
      this.store.setCampaigns([]);
      this.mainView.showForm();
      this.store.setLoading(false, messages.loadingDefault);
    }
  }

  private async handleFetchAccounts(): Promise<void> {
    const messages = this.messages;
    this.store.setErrorMessage(null);
    this.store.setCampaigns([]);
    this.store.setSelectedAccount(null);

    if (!this.store.getState().accessToken || !this.mainView.getDeveloperToken()) {
      this.store.setErrorMessage(messages.errorDeveloperTokenRequired);
      return;
    }

    this.store.setLoading(true, messages.loadingAccounts);
    try {
      const accounts = await this.googleAdsService.getAccounts();
      this.store.setAccounts(accounts);
    } catch (error) {
      this.store.setAccounts(createMockAccounts());
      this.store.setErrorMessage(
        this.i18n.format(messages.errorApiFallback, {
          error: this.toErrorMessage(error),
        }),
      );
    } finally {
      this.store.setLoading(false, messages.loadingDefault);
    }

    this.mainView.showAccounts();
  }

  private async handleAccountSelection(account: GoogleAdsAccount): Promise<void> {
    const messages = this.messages;
    this.store.setSelectedAccount(account);
    this.store.setErrorMessage(null);
    this.mainView.showDetails();
    this.store.setLoading(true, messages.loadingCampaigns);

    try {
      const campaigns = await this.googleAdsService.getCampaigns(account.id);
      this.store.setCampaigns(campaigns);
    } catch (error) {
      this.store.setCampaigns(createMockCampaigns());
      this.store.setErrorMessage(
        this.i18n.format(messages.errorGaqlFallback, {
          error: this.toErrorMessage(error),
        }),
      );
    } finally {
      this.store.setLoading(false, messages.loadingDefault);
    }
  }

  private handleLanguageChange(language: AppLanguage): void {
    const nextLanguage = I18nService.toSupportedLanguage(language);
    if (!nextLanguage) {
      return;
    }

    this.i18n.setLanguage(nextLanguage);
    this.persistLanguageInUrl(nextLanguage);
    this.cookies.set(appConfig.languageCookieKey, nextLanguage, {
      days: appConfig.languageCookieDays,
    });
    this.mainView.setLanguage(nextLanguage);
    this.applyLanguage();
    this.applyLegalContent();
    this.render(this.store.getState());
    this.tutorial.recalculate();
  }

  private applyLanguage(): void {
    const translations = this.i18n.getTranslations();
    this.mainView.setTranslations(translations.mainView);
    this.accountListView.setTranslations(translations.accountList);
    this.accountDetailView.setTranslations(translations.accountDetail, this.i18n.getLocale());
    document.documentElement.lang = this.i18n.getLocale();
    document.documentElement.dir = this.i18n.getDirection();
  }

  private handleThemeToggle(): void {
    this.currentTheme = this.themeService.toggleTheme(this.currentTheme);
    this.mainView.setTheme(this.currentTheme);
    this.themeService.applyTheme(this.currentTheme);
    this.cookies.set(appConfig.themeCookieKey, this.currentTheme, {
      days: appConfig.themeCookieDays,
    });
    this.tutorial.recalculate();
  }

  private handleOpenLegalDocument(documentKey: LegalDocumentKey): void {
    this.mainView.showLegalDocument(documentKey);
  }

  private startTutorialOnWindowLoad(): void {
    const startTutorial = () => {
      this.tutorial.start(this.buildTutorialSteps());
    };

    if (document.readyState === "complete") {
      startTutorial();
      return;
    }

    window.addEventListener("load", startTutorial, { once: true });
  }

  private buildTutorialSteps(): TutorialStep[] {
    return [
      {
        elementSelector: "[data-tutorial='language']",
        text: "Pick your application language from this selector.",
        position: "bottom",
      },
      {
        elementSelector: "[data-tutorial='theme-toggle']",
        text: "Use this button to switch between light and dark themes.",
        position: "bottom",
      },
      {
        elementSelector: "#clientId",
        text: "Enter your Google OAuth Client ID here.",
        position: "bottom",
      },
      {
        elementSelector: "[data-tutorial='login-button']",
        text: "Click this button to start Google OAuth login.",
        position: "bottom",
      },
      {
        elementSelector: "#developerToken",
        text: "After login, add your Google Ads Developer Token.",
        position: "bottom",
      },
      {
        elementSelector: "[data-tutorial='fetch-accounts-button']",
        text: "When token fields are ready, list available accounts from here.",
        position: "top",
      },
      {
        elementSelector: "[data-tutorial='status-card']",
        text: "This panel tracks live app status and selected account context.",
        position: "top",
      },
    ];
  }

  private resolveInitialLanguage(): AppLanguage {
    const fromUrl = I18nService.toSupportedLanguage(new URLSearchParams(window.location.search).get("lang"));
    if (fromUrl) {
      return fromUrl;
    }

    const fromCookie = I18nService.toSupportedLanguage(this.cookies.get(appConfig.languageCookieKey));
    if (fromCookie) {
      return fromCookie;
    }

    const preferredBrowserLanguage = navigator.languages?.[0] ?? navigator.language;
    const fromBrowser = I18nService.resolveFromNavigator(preferredBrowserLanguage);
    return fromBrowser ?? appConfig.defaultLanguage;
  }

  private resolveInitialTheme(): AppTheme {
    const fromCookie = ThemeService.toSupportedTheme(this.cookies.get(appConfig.themeCookieKey));
    if (fromCookie) {
      return fromCookie;
    }

    return ThemeService.resolveFromSystem() ?? appConfig.defaultTheme;
  }

  private get messages(): MessageTranslations {
    return this.i18n.getTranslations().messages;
  }

  private syncSeo(state: AppState): void {
    const mainText = this.i18n.getTranslations().mainView;
    this.seoService.sync({
      language: this.i18n.getLanguage(),
      locale: this.i18n.getLocale(),
      title: mainText.title,
      subtitle: mainText.subtitle,
      noticeText: mainText.noticeText,
      accountCount: state.accounts.length,
      campaignCount: state.campaigns.length,
    });
  }

  private applyLegalContent(): void {
    const legalText = this.legalService.get(this.i18n.getLanguage());
    this.mainView.setLegalValues({
      text: legalText,
      projectRepoUrl: appConfig.projectRepoUrl,
      googleAdsApiVersion: this.resolveGoogleAdsApiVersion(),
      year: new Date().getFullYear(),
    });
  }

  private resolveGoogleAdsApiVersion(): string {
    const result = /\/(v\d+)(?:\/|$)/i.exec(appConfig.googleAdsApiBaseUrl);
    return result?.[1]?.toUpperCase() ?? "V23";
  }

  private persistLanguageInUrl(language: AppLanguage): void {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", language);
    url.hash = "";
    window.history.replaceState(null, "", `${url.pathname}${url.search}`);
  }

  private toErrorMessage(error: unknown): string {
    return resolveLocalizedError(error, this.messages, {
      format: this.i18n.format.bind(this.i18n),
    });
  }
}

export function useAdsAuthController(mountPoint: HTMLElement): AppController {
  return new AdsAuthController(mountPoint);
}
