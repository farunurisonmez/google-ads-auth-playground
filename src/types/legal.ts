import type { AppLanguage } from "./i18n";

export type LegalDocumentKey = "about" | "privacy" | "cookies";

export interface LegalDocument {
  title: string;
  paragraphs: string[];
}

export interface LegalTranslations {
  openSourcePrefix: string;
  openSourceLinkLabel: string;
  adsApiVersionLabel: string;
  copyrightTemplate: string;
  legalNotice: string;
  aboutLinkLabel: string;
  privacyLinkLabel: string;
  cookiesLinkLabel: string;
  closeLabel: string;
  documents: Record<LegalDocumentKey, LegalDocument>;
}

export type LegalTranslationMap = Record<AppLanguage, LegalTranslations>;
