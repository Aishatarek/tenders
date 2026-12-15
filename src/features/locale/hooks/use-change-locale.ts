"use client";

import { useRouter } from "next/navigation";
import { useCallback, useOptimistic, useTransition } from "react";
import type { Locale } from "@/i18n/config";
import { serializeLocaleCookie } from "@/i18n/routing";
import { useLocale } from "@/features/locale/components/locale-provider";

export function useChangeLocale() {
  const { locale } = useLocale();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [selected, setSelected] = useOptimistic(locale);

  const changeLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      document.cookie = serializeLocaleCookie(next);
      startTransition(() => {
        setSelected(next);
        router.refresh();
      });
    },
    [locale, router, setSelected],
  );

  return { selected, isPending, changeLocale };
}
