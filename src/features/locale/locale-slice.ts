import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PersistenceConfig } from "@/store/connect-persistence";
import { DEFAULT_LOCALE, LOCALE_DIRECTION, isLocale, type Locale } from "@/i18n/config";
import { translate } from "@/i18n/translate";

export interface LocaleState {
  locale: Locale;
}

/** Arabic until the saved preference is restored after mount, so SSR and hydration agree. */
const initialState: LocaleState = { locale: DEFAULT_LOCALE };

const localeSlice = createSlice({
  name: "locale",
  initialState,
  reducers: {
    setLocale(state, action: PayloadAction<Locale>) {
      state.locale = action.payload;
    },
  },
});

export const { setLocale } = localeSlice.actions;
export const localeReducer = localeSlice.reducer;

export const selectLocale = (state: { locale: LocaleState }) => state.locale.locale;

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
