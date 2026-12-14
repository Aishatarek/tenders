import ar from "@/i18n/ar.json";
import en from "@/i18n/en.json";
import { INTL_LOCALE, type Locale } from "@/i18n/config";

export type Dictionary = typeof en;

/** Dot-separated paths to every string leaf in the dictionary. */
type LeafPaths<T, Prefix extends string = ""> = {
  [K in keyof T & string]: T[K] extends string
    ? `${Prefix}${K}`
    : LeafPaths<T[K], `${Prefix}${K}.`>;
}[keyof T & string];

export type TranslationKey = LeafPaths<Dictionary>;
export type TranslationParams = Record<string, string | number>;

// Typing `ar` as `Dictionary` makes a missing or extra key a compile error.
const dictionaries: Record<Locale, Dictionary> = { ar, en };

function lookup(dictionary: Dictionary, key: string): string | undefined {
  let node: unknown = dictionary;
  for (const segment of key.split(".")) {
    if (typeof node !== "object" || node === null) return undefined;
    node = (node as Record<string, unknown>)[segment];
  }
  return typeof node === "string" ? node : undefined;
}

export function translate(
  locale: Locale,
  key: TranslationKey,
  params?: TranslationParams,
): string {
  const template = lookup(dictionaries[locale], key) ?? key;
  if (!params) return template;

  const numberFormat = new Intl.NumberFormat(INTL_LOCALE[locale]);
  return template.replace(/\{(\w+)\}/g, (placeholder, name: string) => {
    const value = params[name];
    if (value === undefined) return placeholder;
    return typeof value === "number" ? numberFormat.format(value) : value;
  });
}

export type TranslateFn = (key: TranslationKey, params?: TranslationParams) => string;
