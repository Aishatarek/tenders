"use client";

import { Languages } from "lucide-react";
import { useLocale } from "@/contexts/locale-context";
import { LOCALES } from "@/i18n/config";

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLocale();

  return (
    <div
      role="group"
      aria-label={t("language.label")}
      className="flex items-center gap-2"
    >
      <Languages aria-hidden="true" className="hidden size-4 text-slate-500 sm:block" />
      <div className="inline-flex rounded-lg bg-slate-100 p-1">
        {LOCALES.map((code) => {
          const active = code === locale;
          return (
            <button
              key={code}
              type="button"
              lang={code}
              aria-pressed={active}
              aria-label={t("language.switchTo", { language: t(`language.${code}`) })}
              onClick={() => setLocale(code)}
              className={`min-h-10 min-w-14 rounded-md px-2.5 sm:min-w-16 sm:px-3 text-sm font-medium transition-colors ${
                active
                  ? "bg-white text-teal-800 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {t(`language.${code}`)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
