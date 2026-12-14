import { DEFAULT_LOCALE, LOCALE_DIRECTION, isLocale, type Locale } from "@/i18n/config";
import { translate } from "@/i18n/translate";
import type { PersistenceConfig } from "@/store/connect-persistence";
import { selectLocale, setLocale, type LocaleState } from "@/features/locale/store/locale-slice";

/** Persisted in localStorage; applying a language also updates <html lang dir> and the page title. */
export const localePersistence: PersistenceConfig<{ locale: LocaleState }, Locale> = {
  key: "tender-explorer.locale",
  select: selectLocale,
  parse: (raw) => (isLocale(raw) ? raw : DEFAULT_LOCALE),
  serialize: (locale) => locale,
  restore: setLocale,
  onChange: (locale) => {
    document.documentElement.lang = locale;
    document.documentElement.dir = LOCALE_DIRECTION[locale];
    document.title = translate(locale, "meta.title");
  },
};
