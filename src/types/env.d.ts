interface ImportMetaEnv {
  readonly VITE_GOOGLE_ADS_API_BASE_URL?: string;
  readonly VITE_SITE_URL?: string;
  readonly VITE_PROJECT_REPO_URL?: string;
  readonly VITE_OAUTH_SCOPE?: string;
  readonly VITE_TOKEN_STORAGE_KEY?: string;
  readonly VITE_TOKEN_TTL_MS?: string;
  readonly VITE_LANGUAGE_COOKIE_KEY?: string;
  readonly VITE_LANGUAGE_COOKIE_DAYS?: string;
  readonly VITE_DEFAULT_LANGUAGE?: string;
  readonly VITE_THEME_COOKIE_KEY?: string;
  readonly VITE_THEME_COOKIE_DAYS?: string;
  readonly VITE_DEFAULT_THEME?: "light" | "dark";
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
