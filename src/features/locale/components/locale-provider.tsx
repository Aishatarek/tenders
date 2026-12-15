"use client";

import { createContext, use, useCallback, type ReactNode } from "react";
import { LOCALE_DIRECTION, type Locale, type TextDirection } from "@/i18n/config";
import { translate, type TranslateFn } from "@/i18n/translate";

const LocaleContext = createContext<Locale | null>(null);

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext value={locale}>{children}</LocaleContext>;
}

interface UseLocaleResult {
  locale: Locale;
  dir: TextDirection;
  t: TranslateFn;
}

export function useLocale(): UseLocaleResult {
  const locale = use(LocaleContext);
  if (locale === null) throw new Error("useLocale() must be used inside <LocaleProvider>.");
  const t = useCallback<TranslateFn>((key, params) => translate(locale, key, params), [locale]);
  return { locale, dir: LOCALE_DIRECTION[locale], t };
}
