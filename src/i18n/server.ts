import { notFound } from "next/navigation";
import { locale as localeParam } from "next/root-params";
import { LOCALE_DIRECTION, isLocale, type Locale } from "@/i18n/config";
import { translate, type TranslateFn } from "@/i18n/translate";

export async function getLocale(): Promise<Locale> {
  const value = await localeParam();
  if (!isLocale(value)) notFound();
  return value;
}

export async function getTranslator(): Promise<{ locale: Locale; dir: "rtl" | "ltr"; t: TranslateFn }> {
  const locale = await getLocale();
  return {
    locale,
    dir: LOCALE_DIRECTION[locale],
    t: (key, params) => translate(locale, key, params),
  };
}
