// Shared helper to build TanStack Start route head() metadata (SSR-rendered) with SEO & OpenGraph support.
import { SupportedLanguage, DEFAULT_LANGUAGE } from "./i18n/languages";

export const SITE_URL = "https://salemylink.com";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

export interface HeadInput {
  title: string;
  description: string;
  path: string; // e.g. "/tag/ielts" or "/"
  keywords?: string | string[] | undefined;
  image?: string | undefined;
  type?: "website" | "article" | "product" | undefined;
  noindex?: boolean | undefined;
  follow?: boolean | undefined;
  ogTitle?: string | undefined;
  ogDescription?: string | undefined;
  twTitle?: string | undefined;
  twDescription?: string | undefined;
  structuredData?: object | object[] | undefined;
  lang?: SupportedLanguage | undefined;
  publishedTime?: string | undefined;
  modifiedTime?: string | undefined;
  author?: string | undefined;
  price?: number | undefined;
  currency?: string | undefined;
}

/**
 * Strip leading/trailing stray quotes, leading ellipsis, and normalize whitespace
 * so meta titles & descriptions never start with `"`, `...`, or broken fragments.
 */
export function cleanSeoText(raw: string): string {
  return (raw || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^(?:\.{2,}|…)+\s*/, "")
    .replace(/^["'“”«»`]+/, "")
    .replace(/["'“”«»`]+$/, "")
    .trim();
}

const clamp = (raw: string, maxLen = 158): string => {
  const normalized = cleanSeoText(raw);
  if (normalized.length <= maxLen) return normalized;

  const sliced = normalized.slice(0, maxLen);

  // Prefer ending on a complete sentence boundary (. ! ?) in the second half of the limit
  const sentenceEnd = Math.max(
    sliced.lastIndexOf(". "),
    sliced.lastIndexOf("! "),
    sliced.lastIndexOf("? "),
  );
  if (sentenceEnd >= Math.floor(maxLen * 0.55)) {
    return sliced.slice(0, sentenceEnd + 1).trim();
  }

  // Otherwise cut cleanly at a word boundary, stripping dangling punctuation or unclosed parentheses
  const cut = normalized.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(" ");
  let base = lastSpace > Math.floor(maxLen * 0.6) ? cut.slice(0, lastSpace) : cut;
  base = base.replace(/\s*\([^)]*$/, "").replace(/[\s\-–—,:;(["'“”]+$/, "").trim();
  return `${base}…`;
};

export function buildHead(input: HeadInput) {
  const {
    title,
    description,
    path,
    keywords,
    image = DEFAULT_IMAGE,
    type = "website",
    noindex = false,
    follow = false,
    ogTitle,
    ogDescription,
    twTitle,
    twDescription,
    structuredData,
    lang = DEFAULT_LANGUAGE,
    publishedTime,
    modifiedTime,
    author,
    price,
    currency = "VND",
  } = input;

  const cleanTitle = cleanSeoText(title);
  const fullTitle = cleanTitle.includes("Salemylink") ? cleanTitle : `${cleanTitle} | Salemylink`;
  const cleanPath = path === "/" ? "" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  const canonical = `${SITE_URL}${cleanPath || "/"}`;
  const desc = clamp(description);
  const socialTitle = ogTitle ? cleanSeoText(ogTitle) : fullTitle;
  const socialDesc = clamp(ogDescription || description);
  const twitterDesc = clamp(twDescription || ogDescription || description);
  const robots = noindex
    ? follow
      ? "noindex, follow"
      : "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  // Base Meta Tags
  const meta: Array<Record<string, string>> = [
    { title: fullTitle },
    { name: "description", content: desc },
    { name: "robots", content: robots },
    { property: "og:type", content: type },
    { property: "og:url", content: canonical },
    { property: "og:title", content: socialTitle },
    { property: "og:description", content: socialDesc },
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: socialTitle },
    // OpenGraph Locale (Vietnamese)
    { property: "og:locale", content: lang === "en" ? "en_US" : lang === "zh" ? "zh_CN" : lang === "es" ? "es_ES" : "vi_VN" },
    { property: "og:site_name", content: "Salemylink.com" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:site", content: "@salemylink" },
    { name: "twitter:creator", content: "@salemylink" },
    { name: "twitter:url", content: canonical },
    { name: "twitter:title", content: twTitle || socialTitle },
    { name: "twitter:description", content: twitterDesc },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: twTitle || socialTitle },
    { name: "language", content: "Vietnamese" },
    { httpEquiv: "content-language", content: "vi" },
    { name: "geo.region", content: "VN" },
    { name: "geo.placename", content: "Vietnam" },
  ];

  if (type === "product" && typeof price === "number" && Number.isFinite(price)) {
    meta.push(
      { property: "product:price:amount", content: String(price) },
      { property: "product:price:currency", content: currency }
    );
  }
  if (publishedTime) {
    meta.push({ property: "article:published_time", content: publishedTime });
  }
  if (modifiedTime) {
    meta.push({ property: "article:modified_time", content: modifiedTime });
  }
  if (author) {
    meta.push({ property: "article:author", content: author });
  }

  if (keywords) {
    meta.push({
      name: "keywords",
      content: Array.isArray(keywords) ? keywords.join(", ") : keywords,
    });
  }

  // Canonical link (omit redundant self-same hreflang alternates on single-URL Vietnamese site)
  const links: Array<Record<string, string>> = [];

  if (!noindex) {
    links.push({ rel: "canonical", href: canonical });
  }

  const head: {
    meta: Array<Record<string, string>>;
    links: Array<Record<string, string>>;
    scripts?: Array<Record<string, string>>;
  } = {
    meta,
    links,
  };

  if (structuredData) {
    const formattedData = Array.isArray(structuredData)
      ? { "@context": "https://schema.org", "@graph": structuredData }
      : "@context" in structuredData
        ? structuredData
        : { "@context": "https://schema.org", ...structuredData };

    head.scripts = [
      {
        type: "application/ld+json",
        id: "page-structured-data",
        "data-seo-managed": "true",
        children: JSON.stringify(formattedData),
      },
    ];
  }

  return head;
}
