export const LOCALES = ["ar", "en"] as const;

export type Locale = (typeof LOCALES)[number];
export type TextDirection = "rtl" | "ltr";

/** Arabic is the product's default language. */
export const DEFAULT_LOCALE: Locale = "ar";

export const LOCALE_DIRECTION: Record<Locale, TextDirection> = {
  ar: "rtl",
  en: "ltr",
};

/**
 * BCP 47 tags handed to `Intl`. Arabic uses the Saudi locale (SAR is the
 * dataset currency) with the Gregorian calendar, since `ar-SA` would
 * otherwise default to the Umm al-Qura calendar and dates would no longer
 * line up with the ISO dates in the data.
 */
export const INTL_LOCALE: Record<Locale, string> = {
  ar: "ar-SA-u-ca-gregory",
  en: "en-US",
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}
