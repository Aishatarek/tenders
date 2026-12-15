"use client";

import { ChevronDown, Globe } from "lucide-react";
import { useId } from "react";
import { useChangeLocale, useLocale } from "@/features/locale";
import { LOCALES, isLocale } from "@/i18n/config";

export function LanguageSwitcher() {
  const { t } = useLocale();
  const { selected, isPending, changeLocale } = useChangeLocale();
  const id = useId();

  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {t("language.label")}
      </label>
      <Globe
        aria-hidden="true"
        strokeWidth={1.75}
        className="pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2 text-brand"
      />
      <select
        id={id}
        value={selected}
        aria-busy={isPending}
        onChange={(event) => {
          const next = event.target.value;
          if (isLocale(next)) changeLocale(next);
        }}
        className="min-h-11 min-w-36 appearance-none rounded-lg border border-line bg-white ps-10 pe-9 text-sm font-semibold text-ink hover:border-brand/50 aria-busy:opacity-70"
      >
        {LOCALES.map((code) => (
          <option key={code} value={code} lang={code}>
            {t(`language.${code}`)}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted"
      />
    </div>
  );
}
