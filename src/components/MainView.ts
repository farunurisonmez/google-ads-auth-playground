import type { AppLanguage, MainViewTranslations } from "../types/i18n";
import type { LegalDocumentKey, LegalTranslations } from "../types/legal";
import type { AppTheme } from "../types/theme";
import { createButton } from "./shared/Button";
import { createInput, type InputField } from "./shared/Input";
import { createLoader, type LoaderComponent } from "./shared/Loader";

interface AuthFormValues {
  clientId: string;
  redirectUri: string;
}

interface ApiFormValues {
  developerToken: string;
  managerCustomerId: string;
}

interface DashboardStats {
  isConnected: boolean;
  accountCount: number;
  campaignCount: number;
  selectedAccountName: string | null;
}

interface LegalBarValues {
  text: LegalTranslations;
  projectRepoUrl: string;
  googleAdsApiVersion: string;
  year: number;
}

const DEFAULT_MAIN_TEXT: MainViewTranslations = {
  title: "Google Ads OAuth2 Playground",
  subtitle: "Manage authentication, account listing, and campaign data in a card-based flow.",
  noteTitle: "Note",
  noticeText: "Browser calls can fail with CORS. Sample data will be shown automatically.",
  oauthTitle: "1. OAuth2 Connection",
  apiTitle: "2. API Request Details",
  statusTitle: "Live Status",
  languageLabel: "Language",
  clientIdLabel: "Client ID",
  clientIdPlaceholder: "123456...apps.googleusercontent.com",
  redirectUriLabel: "Redirect URI (Fallback)",
  redirectUriPlaceholder: "http://localhost:80/",
  redirectUriHelp: "If popup fails, redirect OAuth flow will be used.",
  developerTokenLabel: "Developer Token",
  developerTokenPlaceholder: "XXXXXXXXXX",
  managerCustomerIdLabel: "Manager Customer ID (Optional)",
  managerCustomerIdPlaceholder: "1234567890",
  managerCustomerIdHelp: "If you use MCC, enter the ID without dashes.",
  accessTokenLabel: "OAuth2 Access Token",
  accessTokenPlaceholder: "Filled automatically after Google sign-in...",
  loginButton: "Sign In With Google",
  loginConnectedButton: "Google Account Connected",
  logoutButton: "Sign Out From Google",
  fetchAccountsButton: "List Accounts",
  statusConnected: "Connected",
  statusDisconnected: "Disconnected",
  statsAccounts: "Accounts",
  statsCampaigns: "Campaigns",
  statsSelectedAccount: "Selected Account",
};

export class MainView {
  private readonly root: HTMLDivElement;
  private readonly contentRegion: HTMLDivElement;
  private readonly apiFormContainer: HTMLDivElement;
  private readonly accountsHost: HTMLDivElement;
  private readonly detailsHost: HTMLDivElement;
  private readonly errorBox: HTMLDivElement;
  private readonly titleElement: HTMLHeadingElement;
  private readonly subtitleElement: HTMLParagraphElement;
  private readonly noteTitleElement: HTMLHeadingElement;
  private readonly noticeTextElement: HTMLParagraphElement;
  private readonly oauthTitleElement: HTMLHeadingElement;
  private readonly apiTitleElement: HTMLHeadingElement;
  private readonly statusTitleElement: HTMLHeadingElement;
  private readonly languageLabelElement: HTMLLabelElement;
  private readonly languageTextElement: HTMLSpanElement;
  private readonly languageSelectElement: HTMLSelectElement;
  private readonly themeToggleButton: HTMLButtonElement;
  private readonly loginButton: HTMLButtonElement;
  private readonly logoutButton: HTMLButtonElement;
  private readonly fetchAccountsButton: HTMLButtonElement;
  private readonly connectionBadge: HTMLSpanElement;
  private readonly accountCountLabel: HTMLSpanElement;
  private readonly accountCountValue: HTMLSpanElement;
  private readonly campaignCountLabel: HTMLSpanElement;
  private readonly campaignCountValue: HTMLSpanElement;
  private readonly selectedAccountLabel: HTMLSpanElement;
  private readonly selectedAccountValue: HTMLSpanElement;
  private readonly openSourcePrefixElement: HTMLSpanElement;
  private readonly openSourceLinkElement: HTMLAnchorElement;
  private readonly adsVersionElement: HTMLSpanElement;
  private readonly copyrightElement: HTMLSpanElement;
  private readonly legalNoticeElement: HTMLParagraphElement;
  private readonly aboutLinkButton: HTMLButtonElement;
  private readonly privacyLinkButton: HTMLButtonElement;
  private readonly cookieLinkButton: HTMLButtonElement;
  private readonly legalDialog: HTMLDivElement;
  private readonly legalDialogTitle: HTMLHeadingElement;
  private readonly legalDialogBody: HTMLDivElement;
  private readonly legalDialogCloseButton: HTMLButtonElement;
  private readonly clientIdField: InputField;
  private readonly redirectUriField: InputField;
  private readonly developerTokenField: InputField;
  private readonly managerCustomerIdField: InputField;
  private readonly accessTokenField: InputField;
  private readonly loader: LoaderComponent;
  private text: MainViewTranslations = DEFAULT_MAIN_TEXT;
  private legalText: LegalTranslations | null = null;
  private isConnected = false;

  constructor() {
    this.root = document.createElement("div");
    this.root.className = "app-shell";

    const headingRow = document.createElement("header");
    headingRow.className = "hero-head";

    const headingCopy = document.createElement("div");
    headingCopy.className = "hero-copy";

    this.titleElement = document.createElement("h1");
    this.titleElement.className = "title";

    this.subtitleElement = document.createElement("p");
    this.subtitleElement.className = "hero-subtitle";

    headingCopy.append(this.titleElement, this.subtitleElement);

    const heroActions = document.createElement("div");
    heroActions.className = "hero-actions";

    this.languageLabelElement = document.createElement("label");
    this.languageLabelElement.className = "language-label";
    this.languageLabelElement.setAttribute("for", "appLanguage");
    this.languageLabelElement.setAttribute("data-tutorial", "language");

    this.languageTextElement = document.createElement("span");
    this.languageTextElement.className = "language-label-text";

    this.languageSelectElement = document.createElement("select");
    this.languageSelectElement.id = "appLanguage";
    this.languageSelectElement.className = "language-select";

    this.languageLabelElement.append(this.languageTextElement, this.languageSelectElement);

    this.themeToggleButton = document.createElement("button");
    this.themeToggleButton.type = "button";
    this.themeToggleButton.className = "theme-toggle";
    this.themeToggleButton.setAttribute("data-tutorial", "theme-toggle");

    this.connectionBadge = document.createElement("span");
    this.connectionBadge.className = "status-chip status-chip-offline";

    heroActions.append(this.languageLabelElement, this.themeToggleButton, this.connectionBadge);
    headingRow.append(headingCopy, heroActions);

    this.apiFormContainer = document.createElement("div");
    this.apiFormContainer.className = "bento-grid";

    const noticeCard = document.createElement("section");
    noticeCard.className = "bento-card bento-card--notice";
    this.noteTitleElement = document.createElement("h2");
    this.noteTitleElement.className = "panel-title";
    this.noticeTextElement = document.createElement("p");
    this.noticeTextElement.className = "muted-text";
    noticeCard.append(this.noteTitleElement, this.noticeTextElement);

    const oauthCard = document.createElement("section");
    oauthCard.className = "bento-card bento-card--oauth";
    this.oauthTitleElement = document.createElement("h2");
    this.oauthTitleElement.className = "panel-title";

    this.clientIdField = createInput({
      id: "clientId",
      label: DEFAULT_MAIN_TEXT.clientIdLabel,
      placeholder: DEFAULT_MAIN_TEXT.clientIdPlaceholder,
    });
    this.redirectUriField = createInput({
      id: "redirectUri",
      label: DEFAULT_MAIN_TEXT.redirectUriLabel,
      placeholder: DEFAULT_MAIN_TEXT.redirectUriPlaceholder,
      helperText: DEFAULT_MAIN_TEXT.redirectUriHelp,
    });

    const authActions = document.createElement("div");
    authActions.className = "auth-actions";

    this.loginButton = createButton({
      label: DEFAULT_MAIN_TEXT.loginButton,
      variant: "secondary",
      className: "w-full",
    });
    this.loginButton.setAttribute("data-tutorial", "login-button");

    this.logoutButton = createButton({
      label: DEFAULT_MAIN_TEXT.logoutButton,
      variant: "danger",
      className: "w-full",
      disabled: true,
    });
    this.logoutButton.hidden = true;

    authActions.append(this.loginButton, this.logoutButton);
    oauthCard.append(
      this.oauthTitleElement,
      this.clientIdField.container,
      this.redirectUriField.container,
      authActions,
    );

    const apiCard = document.createElement("section");
    apiCard.className = "bento-card bento-card--api";
    this.apiTitleElement = document.createElement("h2");
    this.apiTitleElement.className = "panel-title";

    this.developerTokenField = createInput({
      id: "developerToken",
      label: DEFAULT_MAIN_TEXT.developerTokenLabel,
      placeholder: DEFAULT_MAIN_TEXT.developerTokenPlaceholder,
    });
    this.managerCustomerIdField = createInput({
      id: "managerCustomerId",
      label: DEFAULT_MAIN_TEXT.managerCustomerIdLabel,
      placeholder: DEFAULT_MAIN_TEXT.managerCustomerIdPlaceholder,
      helperText: DEFAULT_MAIN_TEXT.managerCustomerIdHelp,
    });
    this.accessTokenField = createInput({
      id: "accessToken",
      label: DEFAULT_MAIN_TEXT.accessTokenLabel,
      placeholder: DEFAULT_MAIN_TEXT.accessTokenPlaceholder,
      readOnly: true,
    });
    this.accessTokenField.input.classList.add("readonly-input");

    this.fetchAccountsButton = createButton({
      label: DEFAULT_MAIN_TEXT.fetchAccountsButton,
      variant: "primary",
      className: "w-full",
      disabled: true,
    });
    this.fetchAccountsButton.setAttribute("data-tutorial", "fetch-accounts-button");

    apiCard.append(
      this.apiTitleElement,
      this.developerTokenField.container,
      this.managerCustomerIdField.container,
      this.accessTokenField.container,
      this.fetchAccountsButton,
    );

    const statusCard = document.createElement("section");
    statusCard.className = "bento-card bento-card--status";
    statusCard.setAttribute("data-tutorial", "status-card");
    this.statusTitleElement = document.createElement("h2");
    this.statusTitleElement.className = "panel-title";

    const statGrid = document.createElement("div");
    statGrid.className = "status-grid";

    const accountStat = this.createStatusStat("Accounts", "0");
    this.accountCountLabel = accountStat.label;
    this.accountCountValue = accountStat.value;

    const campaignStat = this.createStatusStat("Campaigns", "0");
    this.campaignCountLabel = campaignStat.label;
    this.campaignCountValue = campaignStat.value;

    const selectedStat = this.createStatusStat("Selected Account", "-");
    this.selectedAccountLabel = selectedStat.label;
    this.selectedAccountValue = selectedStat.value;
    this.selectedAccountValue.classList.add("status-account-name");

    statGrid.append(accountStat.card, campaignStat.card, selectedStat.card);
    statusCard.append(this.statusTitleElement, statGrid);

    this.apiFormContainer.append(noticeCard, oauthCard, apiCard, statusCard);

    this.errorBox = document.createElement("div");
    this.errorBox.className = "error-box";
    this.errorBox.hidden = true;

    this.accountsHost = document.createElement("div");
    this.accountsHost.className = "view-host bento-surface";
    this.accountsHost.hidden = true;

    this.detailsHost = document.createElement("div");
    this.detailsHost.className = "view-host bento-surface";
    this.detailsHost.hidden = true;

    this.contentRegion = document.createElement("div");
    this.contentRegion.className = "app-content-region";
    this.contentRegion.append(this.apiFormContainer, this.errorBox, this.accountsHost, this.detailsHost);

    const legalStrip = document.createElement("footer");
    legalStrip.className = "legal-strip";

    const openSourceRow = document.createElement("div");
    openSourceRow.className = "legal-row legal-row-open-source";
    this.openSourcePrefixElement = document.createElement("span");
    this.openSourcePrefixElement.className = "legal-prefix";
    this.openSourceLinkElement = document.createElement("a");
    this.openSourceLinkElement.className = "legal-link-anchor";
    this.openSourceLinkElement.target = "_blank";
    this.openSourceLinkElement.rel = "noopener noreferrer";
    openSourceRow.append(this.openSourcePrefixElement, this.openSourceLinkElement);

    const metaRow = document.createElement("div");
    metaRow.className = "legal-row legal-row-meta";
    this.adsVersionElement = document.createElement("span");
    this.adsVersionElement.className = "legal-meta";
    this.copyrightElement = document.createElement("span");
    this.copyrightElement.className = "legal-meta";
    metaRow.append(this.adsVersionElement, this.copyrightElement);

    const linksRow = document.createElement("div");
    linksRow.className = "legal-row legal-row-links";
    this.aboutLinkButton = createButton({
      label: "About",
      variant: "ghost",
      className: "legal-link-button",
    });
    this.privacyLinkButton = createButton({
      label: "Privacy Policy",
      variant: "ghost",
      className: "legal-link-button",
    });
    this.cookieLinkButton = createButton({
      label: "Cookie Policy",
      variant: "ghost",
      className: "legal-link-button",
    });
    linksRow.append(this.aboutLinkButton, this.privacyLinkButton, this.cookieLinkButton);

    this.legalNoticeElement = document.createElement("p");
    this.legalNoticeElement.className = "legal-notice";

    legalStrip.append(openSourceRow, metaRow, linksRow, this.legalNoticeElement);

    this.legalDialog = document.createElement("div");
    this.legalDialog.className = "legal-dialog";
    this.legalDialog.hidden = true;

    const legalDialogCard = document.createElement("article");
    legalDialogCard.className = "legal-dialog-card";

    const legalDialogHeader = document.createElement("header");
    legalDialogHeader.className = "legal-dialog-header";

    this.legalDialogTitle = document.createElement("h2");
    this.legalDialogTitle.className = "legal-dialog-title";

    this.legalDialogCloseButton = createButton({
      label: "Close",
      variant: "secondary",
      className: "legal-dialog-close",
    });

    this.legalDialogBody = document.createElement("div");
    this.legalDialogBody.className = "legal-dialog-body";

    legalDialogHeader.append(this.legalDialogTitle, this.legalDialogCloseButton);
    legalDialogCard.append(legalDialogHeader, this.legalDialogBody);
    this.legalDialog.append(legalDialogCard);

    this.loader = createLoader();

    this.root.append(
      headingRow,
      this.contentRegion,
      legalStrip,
      this.legalDialog,
      this.loader.element,
    );

    this.setTranslations(DEFAULT_MAIN_TEXT);
    this.setTheme("light");
  }

  public mount(target: HTMLElement): void {
    target.innerHTML = "";
    target.append(this.root);
  }

  public setTranslations(text: MainViewTranslations): void {
    this.text = text;
    this.titleElement.textContent = text.title;
    this.subtitleElement.textContent = text.subtitle;
    this.noteTitleElement.textContent = text.noteTitle;
    this.noticeTextElement.textContent = text.noticeText;
    this.oauthTitleElement.textContent = text.oauthTitle;
    this.apiTitleElement.textContent = text.apiTitle;
    this.statusTitleElement.textContent = text.statusTitle;
    this.languageTextElement.textContent = text.languageLabel;

    this.clientIdField.setText({
      label: text.clientIdLabel,
      placeholder: text.clientIdPlaceholder,
    });
    this.redirectUriField.setText({
      label: text.redirectUriLabel,
      placeholder: text.redirectUriPlaceholder,
      helperText: text.redirectUriHelp,
    });
    this.developerTokenField.setText({
      label: text.developerTokenLabel,
      placeholder: text.developerTokenPlaceholder,
    });
    this.managerCustomerIdField.setText({
      label: text.managerCustomerIdLabel,
      placeholder: text.managerCustomerIdPlaceholder,
      helperText: text.managerCustomerIdHelp,
    });
    this.accessTokenField.setText({
      label: text.accessTokenLabel,
      placeholder: text.accessTokenPlaceholder,
    });

    this.fetchAccountsButton.textContent = text.fetchAccountsButton;
    this.logoutButton.textContent = text.logoutButton;
    this.accountCountLabel.textContent = text.statsAccounts;
    this.campaignCountLabel.textContent = text.statsCampaigns;
    this.selectedAccountLabel.textContent = text.statsSelectedAccount;
    this.setLoginConnected(this.isConnected);
  }

  public setLegalValues(values: LegalBarValues): void {
    this.legalText = values.text;
    this.openSourcePrefixElement.textContent = values.text.openSourcePrefix;
    this.openSourceLinkElement.textContent = values.text.openSourceLinkLabel;
    this.openSourceLinkElement.href = values.projectRepoUrl;
    this.adsVersionElement.textContent = `${values.text.adsApiVersionLabel}: ${values.googleAdsApiVersion}`;
    this.copyrightElement.textContent = values.text.copyrightTemplate.replace(
      "{year}",
      String(values.year),
    );
    this.legalNoticeElement.textContent = values.text.legalNotice;
    this.aboutLinkButton.textContent = values.text.aboutLinkLabel;
    this.privacyLinkButton.textContent = values.text.privacyLinkLabel;
    this.cookieLinkButton.textContent = values.text.cookiesLinkLabel;
    this.legalDialogCloseButton.textContent = values.text.closeLabel;
  }

  public setLanguageOptions(options: Array<{ code: AppLanguage; label: string }>): void {
    this.languageSelectElement.innerHTML = "";
    for (const option of options) {
      const optionElement = document.createElement("option");
      optionElement.value = option.code;
      optionElement.textContent = option.label;
      this.languageSelectElement.append(optionElement);
    }
  }

  public setLanguage(language: AppLanguage): void {
    this.languageSelectElement.value = language;
  }

  public onLanguageChange(handler: (language: AppLanguage) => void): void {
    this.languageSelectElement.addEventListener("change", () => {
      handler(this.languageSelectElement.value as AppLanguage);
    });
  }

  public setTheme(theme: AppTheme): void {
    const isDark = theme === "dark";
    this.themeToggleButton.dataset.theme = theme;
    this.themeToggleButton.textContent = isDark ? "☀" : "☾";
    this.themeToggleButton.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode",
    );
    this.themeToggleButton.title = isDark ? "Switch to light mode" : "Switch to dark mode";
  }

  public onThemeToggle(handler: () => void): void {
    this.themeToggleButton.addEventListener("click", handler);
  }

  public onOpenLegalDocument(handler: (documentKey: LegalDocumentKey) => void): void {
    this.aboutLinkButton.addEventListener("click", () => {
      handler("about");
    });
    this.privacyLinkButton.addEventListener("click", () => {
      handler("privacy");
    });
    this.cookieLinkButton.addEventListener("click", () => {
      handler("cookies");
    });
  }

  public onCloseLegalDocument(handler: () => void): void {
    this.legalDialogCloseButton.addEventListener("click", handler);
    this.legalDialog.addEventListener("click", (event) => {
      if (event.target === this.legalDialog) {
        handler();
      }
    });
  }

  public showLegalDocument(documentKey: LegalDocumentKey): void {
    if (!this.legalText) {
      return;
    }

    const documentContent = this.legalText.documents[documentKey];
    this.legalDialogTitle.textContent = documentContent.title;
    this.legalDialogBody.innerHTML = "";

    for (const paragraph of documentContent.paragraphs) {
      const paragraphElement = document.createElement("p");
      paragraphElement.className = "legal-dialog-paragraph";
      paragraphElement.textContent = paragraph;
      this.legalDialogBody.append(paragraphElement);
    }

    this.legalDialog.hidden = false;
  }

  public hideLegalDocument(): void {
    this.legalDialog.hidden = true;
  }

  public attachAccountList(element: HTMLElement): void {
    this.accountsHost.innerHTML = "";
    this.accountsHost.append(element);
  }

  public attachAccountDetails(element: HTMLElement): void {
    this.detailsHost.innerHTML = "";
    this.detailsHost.append(element);
  }

  public getAuthFormValues(): AuthFormValues {
    return {
      clientId: this.clientIdField.input.value.trim(),
      redirectUri: this.redirectUriField.input.value.trim(),
    };
  }

  public getApiFormValues(): ApiFormValues {
    return {
      developerToken: this.developerTokenField.input.value.trim(),
      managerCustomerId: this.managerCustomerIdField.input.value.trim(),
    };
  }

  public getDeveloperToken(): string {
    return this.developerTokenField.input.value.trim();
  }

  public getManagerCustomerId(): string {
    return this.managerCustomerIdField.input.value.trim();
  }

  public setRedirectUri(value: string): void {
    this.redirectUriField.input.value = value;
  }

  public setAccessToken(value: string): void {
    this.accessTokenField.input.value = value;
  }

  public setLoginConnected(isConnected: boolean): void {
    this.isConnected = isConnected;
    this.loginButton.textContent = isConnected ? this.text.loginConnectedButton : this.text.loginButton;
    this.loginButton.classList.toggle("btn-success", isConnected);
    this.connectionBadge.textContent = isConnected ? this.text.statusConnected : this.text.statusDisconnected;
    this.connectionBadge.classList.toggle("status-chip-online", isConnected);
    this.connectionBadge.classList.toggle("status-chip-offline", !isConnected);
  }

  public setLogoutVisible(isVisible: boolean): void {
    this.logoutButton.hidden = !isVisible;
    this.logoutButton.disabled = !isVisible;
  }

  public setDashboardStats(stats: DashboardStats): void {
    this.accountCountValue.textContent = String(stats.accountCount);
    this.campaignCountValue.textContent = String(stats.campaignCount);
    this.selectedAccountValue.textContent = stats.selectedAccountName || "-";
    this.root.classList.toggle("app-connected", stats.isConnected);
  }

  public setFetchButtonEnabled(isEnabled: boolean): void {
    this.fetchAccountsButton.disabled = !isEnabled;
  }

  public showError(message: string | null): void {
    if (!message) {
      this.errorBox.hidden = true;
      this.errorBox.textContent = "";
      return;
    }

    this.errorBox.hidden = false;
    this.errorBox.textContent = message;
  }

  public setLoading(isLoading: boolean, text: string): void {
    this.loader.setText(text);
    this.loader.setVisible(isLoading);
  }

  public showForm(): void {
    this.apiFormContainer.hidden = false;
    this.accountsHost.hidden = true;
    this.detailsHost.hidden = true;
  }

  public showAccounts(): void {
    this.apiFormContainer.hidden = true;
    this.accountsHost.hidden = false;
    this.detailsHost.hidden = true;
  }

  public showDetails(): void {
    this.apiFormContainer.hidden = true;
    this.accountsHost.hidden = true;
    this.detailsHost.hidden = false;
  }

  public onLogin(handler: () => void): void {
    this.loginButton.addEventListener("click", handler);
  }

  public onLogout(handler: () => void): void {
    this.logoutButton.addEventListener("click", handler);
  }

  public onFetchAccounts(handler: () => void): void {
    this.fetchAccountsButton.addEventListener("click", handler);
  }

  private createStatusStat(
    label: string,
    value: string,
  ): {
    card: HTMLDivElement;
    label: HTMLSpanElement;
    value: HTMLSpanElement;
  } {
    const card = document.createElement("div");
    card.className = "status-stat";

    const labelElement = document.createElement("span");
    labelElement.className = "status-label";
    labelElement.textContent = label;

    const valueElement = document.createElement("span");
    valueElement.className = "status-value";
    valueElement.textContent = value;

    card.append(labelElement, valueElement);

    return {
      card,
      label: labelElement,
      value: valueElement,
    };
  }
}
