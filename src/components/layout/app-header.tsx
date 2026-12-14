"use client";

import { Landmark } from "lucide-react";
import Link from "next/link";
import { useLocale } from "@/contexts/locale-context";
import { LanguageSwitcher } from "./language-switcher";

export function AppHeader() {
  const { t } = useLocale();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-6">
          <Link href="/tenders" className="flex min-w-0 items-center gap-3 rounded-lg">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-white">
              <Landmark aria-hidden="true" className="size-5" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-base font-bold text-slate-900">
                {t("brand.name")}
              </span>
              <span className="hidden truncate text-xs text-slate-500 md:block">
                {t("brand.tagline")}
              </span>
            </span>
          </Link>

          <nav aria-label={t("header.navigationLabel")} className="hidden sm:block">
            <Link
              href="/tenders"
              aria-current="page"
              className="inline-flex min-h-10 items-center rounded-lg bg-teal-50 px-3 text-sm font-semibold text-teal-800"
            >
              {t("header.tenders")}
            </Link>
          </nav>
        </div>

        <LanguageSwitcher />
      </div>
    </header>
  );
}
