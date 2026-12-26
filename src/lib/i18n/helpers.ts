type TranslateFn = (path: string, fallbackOrParams?: string | Record<string, string | number>) => string;

/**
 * Map a database category slug to a localized label using i18n keys.
 * Falls back to the raw database name if no slug mapping exists.
 */
export function getLocalizedCategoryName(
  slug: string | null | undefined,
  fallbackName: string | null | undefined,
  t: TranslateFn,
): string {
  const cleanFallback = (fallbackName || "").trim();
  if (!slug) return cleanFallback;
  const normalizedSlug = slug.trim().toLowerCase();
  if (!normalizedSlug) return cleanFallback;
  const key = `categories.${normalizedSlug}`;
  const translated = t(key, cleanFallback || normalizedSlug);
  return translated === key ? cleanFallback || normalizedSlug : translated;
}

/**
 * Map a database status code (product/order/payment/review/withdrawal) to a localized label.
 */
export function getLocalizedStatus(
  status: string | null | undefined,
  t: TranslateFn,
): string {
  if (!status) return "";
  const normalized = status.trim().toLowerCase();
  const key = `status.${normalized}`;
  const translated = t(key, status);
  return translated === key ? status : translated;
}

/**
 * Map a document language code (vi, en, zh, es, bilingual, other) to a localized label.
 */
export function getLocalizedDocLanguage(
  langCode: string | null | undefined,
  t: TranslateFn,
): string {
  const normalized = (langCode || "vi").trim().toLowerCase();
  const key = `docLang.${normalized}`;
  const translated = t(key, normalized);
  return translated === key ? t("docLang.vi", "Tiếng Việt") : translated;
}
