export type AppLanguage =
  | "en"
  | "tr"
  | "zh-CN"
  | "fr"
  | "pt"
  | "ru"
  | "hi"
  | "ja"
  | "de"
  | "ko"
  | "es"
  | "ar"
  | "it";

export type LanguageDirection = "ltr" | "rtl";

export interface MainViewTranslations {
  title: string;
  subtitle: string;
  noteTitle: string;
  noticeText: string;
  oauthTitle: string;
  apiTitle: string;
  statusTitle: string;
  languageLabel: string;
  clientIdLabel: string;
  clientIdPlaceholder: string;
  redirectUriLabel: string;
  redirectUriPlaceholder: string;
  redirectUriHelp: string;
  developerTokenLabel: string;
  developerTokenPlaceholder: string;
  managerCustomerIdLabel: string;
  managerCustomerIdPlaceholder: string;
  managerCustomerIdHelp: string;
  accessTokenLabel: string;
  accessTokenPlaceholder: string;
  loginButton: string;
  loginConnectedButton: string;
  logoutButton: string;
  fetchAccountsButton: string;
  statusConnected: string;
  statusDisconnected: string;
  statsAccounts: string;
  statsCampaigns: string;
  statsSelectedAccount: string;
}

export interface AccountListTranslations {
  title: string;
  backButton: string;
  subtitle: string;
  emptyState: string;
  unknownAccountName: string;
}

export interface AccountDetailTranslations {
  backButton: string;
  selectedAccountLabel: string;
  sectionTitle: string;
  periodLabel: string;
  emptyState: string;
  spendLabel: string;
  clicksLabel: string;
  impressionsLabel: string;
  statusEnabled: string;
  statusPaused: string;
  statusDefault: string;
  unknownAccountName: string;
  unknownCampaignName: string;
}

export interface MessageTranslations {
  loadingDefault: string;
  loadingLogin: string;
  loadingLogout: string;
  loadingAccounts: string;
  loadingCampaigns: string;
  errorClientIdRequired: string;
  errorRedirectRequired: string;
  errorDeveloperTokenRequired: string;
  errorApiFallback: string;
  errorGaqlFallback: string;
  errorLogoutWarning: string;
  errorUnknown: string;
  errorOauthScriptUnavailable: string;
  errorOauthTokenMissing: string;
  errorOauthPopupFailed: string;
  errorOauthWithReason: string;
}

export interface AppTranslations {
  mainView: MainViewTranslations;
  accountList: AccountListTranslations;
  accountDetail: AccountDetailTranslations;
  messages: MessageTranslations;
}

export interface LanguagePack {
  code: AppLanguage;
  name: string;
  locale: string;
  direction: LanguageDirection;
  translations: AppTranslations;
}
