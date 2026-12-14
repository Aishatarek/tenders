"use client";

import { useLocale } from "@/features/locale";
import { LOCALES } from "@/i18n/config";

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLocale();

  return (
    <div role="group" aria-label={t("language.label")} className="flex items-center">
      {LOCALES.map((code, index) => {
        const active = code === locale;
        return (
          <span key={code} className="flex items-center">
            {index > 0 ? <span aria-hidden="true" className="h-4 w-px bg-rule" /> : null}
            <button
              type="button"
              lang={code}
              aria-pressed={active}
              aria-label={t("language.switchTo", { language: t(`language.${code}`) })}
              onClick={() => setLocale(code)}
              className={`min-h-11 px-3 text-sm transition-colors ${
                active
                  ? "font-bold text-ink underline decoration-2 underline-offset-8"
                  : "text-muted hover:text-ink"
              }`}
            >
              {t(`language.${code}`)}
            </button>
          </span>
        );
      })}
    </div>
  );
}
