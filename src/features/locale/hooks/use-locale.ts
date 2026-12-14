"use client";

import { useCallback } from "react";
import { useHydrated } from "@/lib/use-hydrated";
import { DEFAULT_LOCALE, LOCALE_DIRECTION, type Locale, type TextDirection } from "@/i18n/config";
import { translate, type TranslateFn } from "@/i18n/translate";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectLocale, setLocale } from "@/features/locale/store/locale-slice";

interface UseLocaleResult {
  locale: Locale;
  dir: TextDirection;
  setLocale: (locale: Locale) => void;
  t: TranslateFn;
}

/** The current language, its direction, a setter, and the `t()` translate function. */
export function useLocale(): UseLocaleResult {
  const dispatch = useAppDispatch();
  const storedLocale = useAppSelector(selectLocale);
  // The server renders the default language; switch only after hydration.
  const locale = useHydrated() ? storedLocale : DEFAULT_LOCALE;

  const t = useCallback<TranslateFn>(
    (key, params) => translate(locale, key, params),
    [locale],
  );
  const change = useCallback((next: Locale) => dispatch(setLocale(next)), [dispatch]);

  return { locale, dir: LOCALE_DIRECTION[locale], setLocale: change, t };
}
