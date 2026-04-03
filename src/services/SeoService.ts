import type { AppLanguage } from "../types/i18n";

interface SeoServiceOptions {
  siteUrl?: string;
  defaultImagePath?: string;
}

interface SeoPayload {
  language: AppLanguage;
  locale: string;
  title: string;
  subtitle: string;
  noticeText: string;
  accountCount: number;
  campaignCount: number;
}

const SITE_NAME = "Google Ads OAuth2 Playground";
const DEFAULT_IMAGE_PATH = "/favicon.svg";
const DEFAULT_KEYWORDS =
  "Google Ads OAuth2, Google Ads API test tool, Google Ads account explorer, OAuth2 access token, developer token tester, GAQL campaign query";

const SUPPORTED_LANGUAGES: readonly AppLanguage[] = [
  "en",
  "tr",
  "zh-CN",
  "fr",
  "pt",
  "ru",
  "hi",
  "ja",
  "de",
  "ko",
  "es",
  "ar",
  "it",
];

const HREFLANG_BY_LANGUAGE: Record<AppLanguage, string> = {
  en: "en",
  tr: "tr",
  "zh-CN": "zh-CN",
  fr: "fr",
  pt: "pt",
  ru: "ru",
  hi: "hi",
  ja: "ja",
  de: "de",
  ko: "ko",
  es: "es",
  ar: "ar",
  it: "it",
};

export class SeoService {
  private readonly siteRootUrl: string;
  private readonly defaultImageUrl: string;
  private readonly documentRef: Document;

  constructor(documentRef: Document, options: SeoServiceOptions = {}) {
    this.documentRef = documentRef;
    this.siteRootUrl = this.resolveSiteRootUrl(options.siteUrl);
    this.defaultImageUrl = new URL(options.defaultImagePath ?? DEFAULT_IMAGE_PATH, this.siteRootUrl).toString();
  }

  public sync(payload: SeoPayload): void {
    const canonicalUrl = this.buildCanonicalUrl(payload.language);
    const pageTitle = this.buildPageTitle(payload.title);
    const description = this.buildDescription(payload.subtitle, payload.noticeText);

    this.documentRef.title = pageTitle;
    this.setMetaContent("meta-description", description);
    this.setMetaContent("meta-keywords", DEFAULT_KEYWORDS);
    this.setMetaContent("meta-og-title", pageTitle);
    this.setMetaContent("meta-og-description", description);
    this.setMetaContent("meta-og-url", canonicalUrl.toString());
    this.setMetaContent("meta-og-locale", payload.locale.replace("-", "_"));
    this.setMetaContent("meta-og-image", this.defaultImageUrl);
    this.setMetaContent("meta-twitter-title", pageTitle);
    this.setMetaContent("meta-twitter-description", description);
    this.setMetaContent("meta-twitter-image", this.defaultImageUrl);
    this.setMetaContent("meta-application-name", SITE_NAME);
    this.setCanonical(canonicalUrl.toString());
    this.setAlternateLanguageLinks();
    this.setStructuredData({
      payload,
      canonicalUrl: canonicalUrl.toString(),
      description,
      pageTitle,
    });
  }

  private resolveSiteRootUrl(siteUrl: string | undefined): string {
    const fallback = new URL("/", window.location.origin).toString();
    if (!siteUrl) {
      return fallback;
    }

    try {
      return new URL("/", siteUrl).toString();
    } catch {
      return fallback;
    }
  }

  private buildCanonicalUrl(language: AppLanguage): URL {
    const pathName = window.location.pathname || "/";
    const url = new URL(pathName, this.siteRootUrl);
    url.searchParams.set("lang", language);
    return url;
  }

  private buildPageTitle(title: string): string {
    if (title.includes(SITE_NAME)) {
      return title;
    }
    return `${title} | ${SITE_NAME}`;
  }

  private buildDescription(subtitle: string, noticeText: string): string {
    const merged = `${subtitle} ${noticeText}`.replace(/\s+/g, " ").trim();
    return merged.length <= 190 ? merged : `${merged.slice(0, 189).trimEnd()}…`;
  }

  private setMetaContent(id: string, content: string): void {
    const element = this.documentRef.getElementById(id);
    if (!element) {
      return;
    }
    element.setAttribute("content", content);
  }

  private setCanonical(url: string): void {
    const element = this.documentRef.getElementById("canonical-link");
    if (!(element instanceof HTMLLinkElement)) {
      return;
    }
    element.href = url;
  }

  private setAlternateLanguageLinks(): void {
    const previousLinks = this.documentRef.querySelectorAll("link[data-seo-alternate='true']");
    for (const link of previousLinks) {
      link.remove();
    }

    const pathName = window.location.pathname || "/";
    for (const language of SUPPORTED_LANGUAGES) {
      const alternate = new URL(pathName, this.siteRootUrl);
      alternate.searchParams.set("lang", language);

      const element = this.documentRef.createElement("link");
      element.rel = "alternate";
      element.hreflang = HREFLANG_BY_LANGUAGE[language];
      element.href = alternate.toString();
      element.dataset.seoAlternate = "true";
      this.documentRef.head.append(element);
    }

    const xDefault = new URL(pathName, this.siteRootUrl);
    xDefault.searchParams.set("lang", "en");

    const xDefaultElement = this.documentRef.createElement("link");
    xDefaultElement.rel = "alternate";
    xDefaultElement.hreflang = "x-default";
    xDefaultElement.href = xDefault.toString();
    xDefaultElement.dataset.seoAlternate = "true";
    this.documentRef.head.append(xDefaultElement);
  }

  private setStructuredData(input: {
    payload: SeoPayload;
    canonicalUrl: string;
    description: string;
    pageTitle: string;
  }): void {
    const script = this.documentRef.getElementById("structured-data");
    if (!(script instanceof HTMLScriptElement)) {
      return;
    }

    const graph = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": `${this.siteRootUrl}#website`,
          url: this.siteRootUrl,
          name: SITE_NAME,
          inLanguage: SUPPORTED_LANGUAGES,
          description: input.description,
        },
        {
          "@type": "WebApplication",
          "@id": `${this.siteRootUrl}#webapp`,
          name: SITE_NAME,
          alternateName: input.pageTitle,
          url: input.canonicalUrl,
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript and a modern browser",
          inLanguage: input.payload.locale,
          isAccessibleForFree: true,
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
          description: input.description,
          featureList: [
            "Google OAuth2 popup and redirect authentication flows",
            "Google Ads accessible account discovery",
            "Campaign query preview using GAQL over the last 30 days",
            "Multilingual UI and theme preferences",
            "Guided onboarding tutorial with spotlight",
          ],
          keywords: DEFAULT_KEYWORDS,
          additionalProperty: [
            {
              "@type": "PropertyValue",
              name: "sessionAccountCount",
              value: input.payload.accountCount,
            },
            {
              "@type": "PropertyValue",
              name: "sessionCampaignCount",
              value: input.payload.campaignCount,
            },
          ],
          mainEntityOfPage: {
            "@id": `${this.siteRootUrl}#website`,
          },
        },
        {
          "@type": "HowTo",
          "@id": `${this.siteRootUrl}#howto-connect-google-ads`,
          name: "Connect Google Ads API and inspect account data",
          description:
            "Authenticate with Google OAuth2, set API credentials, and retrieve account and campaign data.",
          totalTime: "PT2M",
          step: [
            {
              "@type": "HowToStep",
              name: "Enter OAuth2 Client ID",
              text: "Provide your Google OAuth2 Client ID and confirm the redirect URI.",
            },
            {
              "@type": "HowToStep",
              name: "Sign in with Google",
              text: "Use the built-in OAuth2 flow to generate an access token.",
            },
            {
              "@type": "HowToStep",
              name: "Add Developer Token",
              text: "Enter your Google Ads Developer Token and optional manager customer ID.",
            },
            {
              "@type": "HowToStep",
              name: "List accounts and view campaigns",
              text: "Fetch accessible accounts, pick an account, and review campaign metrics.",
            },
          ],
        },
        {
          "@type": "FAQPage",
          "@id": `${this.siteRootUrl}#faq`,
          mainEntity: [
            {
              "@type": "Question",
              name: "Can this tool call Google Ads API directly from the browser?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Direct browser requests can fail due to CORS policy. The playground includes fallback sample data for exploratory workflows.",
              },
            },
            {
              "@type": "Question",
              name: "Which Google Ads flows are supported?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "The app supports OAuth2 token authentication, accessible customer listing, and campaign metric preview over the last 30 days.",
              },
            },
            {
              "@type": "Question",
              name: "Is the app free to use?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. The tool is free to use for testing and debugging OAuth2 and Google Ads API integration flows.",
              },
            },
          ],
        },
      ],
    };

    script.text = JSON.stringify(graph);
  }
}
