export const LOCALES = ["ar", "en"] as const;

export type Locale = (typeof LOCALES)[number];
export type TextDirection = "rtl" | "ltr";

export const DEFAULT_LOCALE: Locale = "ar";

export const LOCALE_DIRECTION: Record<Locale, TextDirection> = {
  ar: "rtl",
  en: "ltr",
};

export const INTL_LOCALE: Record<Locale, string> = {
  ar: "ar-SA-u-ca-gregory",
  en: "en-US",
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}
