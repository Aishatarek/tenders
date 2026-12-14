import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/config";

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
