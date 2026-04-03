import { LANGUAGE_ORDER, LANGUAGE_PACKS } from "./I18nResources";
import type { AppLanguage, AppTranslations, LanguageDirection, LanguagePack } from "../types/i18n";

const DEFAULT_LANGUAGE: AppLanguage = "en";

export class I18nService {
  private currentLanguage: AppLanguage;

  constructor(initialLanguage: AppLanguage = DEFAULT_LANGUAGE) {
    this.currentLanguage = I18nService.isSupportedLanguage(initialLanguage)
      ? initialLanguage
      : DEFAULT_LANGUAGE;
  }

  public getLanguage(): AppLanguage {
    return this.currentLanguage;
  }

  public setLanguage(language: AppLanguage): void {
    this.currentLanguage = I18nService.isSupportedLanguage(language) ? language : DEFAULT_LANGUAGE;
  }

  public getTranslations(): AppTranslations {
    return LANGUAGE_PACKS[this.currentLanguage].translations;
  }

  public getLocale(): string {
    return LANGUAGE_PACKS[this.currentLanguage].locale;
  }

  public getDirection(): LanguageDirection {
    return LANGUAGE_PACKS[this.currentLanguage].direction;
  }

  public getLanguageOptions(): Array<{ code: AppLanguage; label: string }> {
    return LANGUAGE_ORDER.map((code) => ({
      code,
      label: LANGUAGE_PACKS[code].name,
    }));
  }

  public format(template: string, variables: Record<string, string | number>): string {
    return Object.entries(variables).reduce((result, [key, value]) => {
      return result.replaceAll(`{${key}}`, String(value));
    }, template);
  }

  public static isSupportedLanguage(language: string): language is AppLanguage {
    return language in LANGUAGE_PACKS;
  }

  public static toSupportedLanguage(language: string | null | undefined): AppLanguage | null {
    if (!language) {
      return null;
    }
    if (I18nService.isSupportedLanguage(language)) {
      return language;
    }
    return null;
  }

  public static resolveFromNavigator(navigatorLanguage: string | null | undefined): AppLanguage {
    if (!navigatorLanguage) {
      return DEFAULT_LANGUAGE;
    }

    const normalized = navigatorLanguage.toLowerCase();

    if (normalized.startsWith("zh")) {
      return "zh-CN";
    }
    if (normalized.startsWith("tr")) {
      return "tr";
    }
    if (normalized.startsWith("fr")) {
      return "fr";
    }
    if (normalized.startsWith("pt")) {
      return "pt";
    }
    if (normalized.startsWith("ru")) {
      return "ru";
    }
    if (normalized.startsWith("hi")) {
      return "hi";
    }
    if (normalized.startsWith("ja")) {
      return "ja";
    }
    if (normalized.startsWith("de")) {
      return "de";
    }
    if (normalized.startsWith("ko")) {
      return "ko";
    }
    if (normalized.startsWith("es")) {
      return "es";
    }
    if (normalized.startsWith("ar")) {
      return "ar";
    }
    if (normalized.startsWith("it")) {
      return "it";
    }
    return "en";
  }
}

export function getLanguagePack(language: AppLanguage): LanguagePack {
  return LANGUAGE_PACKS[language];
}
