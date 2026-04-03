import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const LANGUAGES = [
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

const HREFLANG_BY_LANGUAGE = {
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

function resolveSiteRoot(siteUrlValue) {
  const fallbackUrl = "http://localhost:80";
  try {
    return new URL("/", siteUrlValue || fallbackUrl).toString();
  } catch {
    return new URL("/", fallbackUrl).toString();
  }
}

function buildLanguageUrl(siteRoot, language) {
  const url = new URL("/", siteRoot);
  url.searchParams.set("lang", language);
  return url.toString();
}

function buildRobotsTxt(siteRoot) {
  const sitemapUrl = new URL("sitemap.xml", siteRoot).toString();
  return `User-agent: *
Allow: /

Sitemap: ${sitemapUrl}
`;
}

function buildSitemapXml(siteRoot) {
  const generatedOn = new Date().toISOString().slice(0, 10);
  const alternateLinks = LANGUAGES.map((language) => {
    const hrefLang = HREFLANG_BY_LANGUAGE[language];
    const href = buildLanguageUrl(siteRoot, language);
    return `    <xhtml:link rel="alternate" hreflang="${hrefLang}" href="${href}" />`;
  }).join("\n");

  const xDefaultLink = `    <xhtml:link rel="alternate" hreflang="x-default" href="${buildLanguageUrl(siteRoot, "en")}" />`;

  const urlEntries = LANGUAGES.map((language) => {
    const loc = buildLanguageUrl(siteRoot, language);
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${generatedOn}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${language === "en" ? "1.0" : "0.8"}</priority>
${alternateLinks}
${xDefaultLink}
  </url>`;
  }).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${urlEntries}
</urlset>
`;
}

function buildLlmsTxt(siteRoot) {
  const localizedRoutes = LANGUAGES.map((language) => {
    return `- ${buildLanguageUrl(siteRoot, language)}`;
  }).join("\n");

  return `# Google Ads OAuth2 Playground

> Browser-based Google Ads OAuth2 and API testing playground with multilingual interface support.

## Canonical URL
- ${buildLanguageUrl(siteRoot, "en")}

## Localized Entry Points
${localizedRoutes}

## Product Summary
- Tests Google OAuth2 token flows (popup + redirect fallback)
- Lists accessible Google Ads customers
- Runs GAQL campaign queries (last 30 days)
- Provides sample fallback data for CORS/API failures
- Supports light/dark theme and guided onboarding

## Structured Data
- JSON-LD graph includes: WebSite, WebApplication, HowTo, FAQPage

## Crawl Guidance
- Preferred indexing target: language-specific route with \`?lang={code}\`
- Primary language: English (\`lang=en\`)
- App requires JavaScript for full functionality
`;
}

async function main() {
  const scriptPath = fileURLToPath(import.meta.url);
  const projectRoot = path.resolve(path.dirname(scriptPath), "..");
  const publicDir = path.join(projectRoot, "public");
  const siteRoot = resolveSiteRoot(process.env.VITE_SITE_URL);

  await mkdir(publicDir, { recursive: true });
  await writeFile(path.join(publicDir, "robots.txt"), buildRobotsTxt(siteRoot), "utf8");
  await writeFile(path.join(publicDir, "sitemap.xml"), buildSitemapXml(siteRoot), "utf8");
  await writeFile(path.join(publicDir, "llms.txt"), buildLlmsTxt(siteRoot), "utf8");
}

await main();
