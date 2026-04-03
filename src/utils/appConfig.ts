import type { AppLanguage } from "../types/i18n";
import type { AppTheme } from "../types/theme";

const DEFAULT_TOKEN_TTL_MS = 60 * 60 * 1000;
const DEFAULT_COOKIE_DAYS = 365;

export interface AppConfig {
  googleAdsApiBaseUrl: string;
  siteUrl: string | undefined;
  projectRepoUrl: string;
  oauthScope: string;
  tokenStorageKey: string;
  tokenTtlMs: number;
  languageCookieKey: string;
  languageCookieDays: number;
  defaultLanguage: AppLanguage;
  themeCookieKey: string;
  themeCookieDays: number;
  defaultTheme: AppTheme;
}

function readPositiveInt(value: string | undefined, fallback: number): number {
  if (!value) {
    return fallback;
  }
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return fallback;
  }
  return parsed;
}

function readSiteUrl(value: string | undefined): string | undefined {
  if (!value) {
    return undefined;
  }

  try {
    return new URL(value).toString();
  } catch {
    return undefined;
  }
}

function readDefaultLanguage(value: string | undefined): AppLanguage {
  if (value === "tr" || value === "zh-CN" || value === "fr" || value === "pt" || value === "ru") {
    return value;
  }
  if (value === "hi" || value === "ja" || value === "de" || value === "ko" || value === "es") {
    return value;
  }
  if (value === "ar" || value === "it" || value === "en") {
    return value;
  }
  return "en";
}

function readDefaultTheme(value: string | undefined): AppTheme {
  return value === "dark" ? "dark" : "light";
}

export const appConfig: AppConfig = {
  googleAdsApiBaseUrl: import.meta.env.VITE_GOOGLE_ADS_API_BASE_URL ?? "https://googleads.googleapis.com/v23",
  siteUrl: readSiteUrl(import.meta.env.VITE_SITE_URL),
  projectRepoUrl: import.meta.env.VITE_PROJECT_REPO_URL ?? "https://github.com/your-org/ads-auth-playground",
  oauthScope: import.meta.env.VITE_OAUTH_SCOPE ?? "https://www.googleapis.com/auth/adwords",
  tokenStorageKey: import.meta.env.VITE_TOKEN_STORAGE_KEY ?? "gads_access_token",
  tokenTtlMs: readPositiveInt(import.meta.env.VITE_TOKEN_TTL_MS, DEFAULT_TOKEN_TTL_MS),
  languageCookieKey: import.meta.env.VITE_LANGUAGE_COOKIE_KEY ?? "gads_language",
  languageCookieDays: readPositiveInt(import.meta.env.VITE_LANGUAGE_COOKIE_DAYS, DEFAULT_COOKIE_DAYS),
  defaultLanguage: readDefaultLanguage(import.meta.env.VITE_DEFAULT_LANGUAGE),
  themeCookieKey: import.meta.env.VITE_THEME_COOKIE_KEY ?? "gads_theme",
  themeCookieDays: readPositiveInt(import.meta.env.VITE_THEME_COOKIE_DAYS, DEFAULT_COOKIE_DAYS),
  defaultTheme: readDefaultTheme(import.meta.env.VITE_DEFAULT_THEME),
};
