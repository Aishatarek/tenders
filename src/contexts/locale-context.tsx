"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  DEFAULT_LOCALE,
  LOCALE_DIRECTION,
  isLocale,
  type Locale,
  type TextDirection,
} from "@/i18n/config";
import { translate, type TranslateFn } from "@/i18n/translate";
import { createLocalStorageStore } from "@/lib/local-storage-store";

const localeStore = createLocalStorageStore<Locale>({
  key: "tender-explorer.locale",
  fallback: DEFAULT_LOCALE,
  parse: (raw) => (isLocale(raw) ? raw : DEFAULT_LOCALE),
  serialize: (locale) => locale,
});

interface LocaleContextValue {
  locale: Locale;
  dir: TextDirection;
  setLocale: (locale: Locale) => void;
  t: TranslateFn;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    localeStore.subscribe,
    localeStore.getSnapshot,
    localeStore.getServerSnapshot,
  );
  const dir = LOCALE_DIRECTION[locale];

  // <html> and <title> live outside React's tree, so this is a genuine
  // synchronisation with an external system.
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.title = translate(locale, "meta.title");
  }, [locale, dir]);

  const t = useCallback<TranslateFn>(
    (key, params) => translate(locale, key, params),
    [locale],
  );

  const value = useMemo<LocaleContextValue>(
    () => ({ locale, dir, setLocale: localeStore.set, t }),
    [locale, dir, t],
  );

  return <LocaleContext value={value}>{children}</LocaleContext>;
}

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used within <LocaleProvider>");
  return context;
}
