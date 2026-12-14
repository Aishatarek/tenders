"use client";

import { Landmark } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/contexts/locale-context";
import { formatNumber } from "@/lib/format";
import { selectSavedCount } from "@/features/tenders/store/saved-tenders-selectors";
import { useAppSelector } from "@/store/hooks";
import { LanguageSwitcher } from "./language-switcher";

const NAV_LINK =
  "inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold transition-colors";

export function AppHeader() {
  const { t, locale } = useLocale();
  const pathname = usePathname();
  const savedCount = useAppSelector(selectSavedCount);
  const onSavedPage = pathname.startsWith("/tenders/saved");

  const linkClass = (active: boolean) =>
    `${NAV_LINK} ${active ? "bg-teal-50 text-teal-800" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-6 gap-y-1 px-4 py-2 sm:px-6 lg:px-8">
        <Link href="/tenders" className="flex min-h-12 min-w-0 items-center gap-3 rounded-lg">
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

        {/* Own row on phones (order-last), inline from `sm` up. */}
        <nav
          aria-label={t("header.navigationLabel")}
          className="order-last -mx-1 flex w-full items-center gap-1 overflow-x-auto pb-1 sm:order-none sm:mx-0 sm:w-auto sm:pb-0"
        >
          <Link
            href="/tenders"
            aria-current={pathname === "/tenders" ? "page" : undefined}
            className={linkClass(pathname === "/tenders")}
          >
            {t("header.tenders")}
          </Link>
          <Link
            href="/tenders/saved"
            aria-current={onSavedPage ? "page" : undefined}
            className={linkClass(onSavedPage)}
          >
            {t("header.saved")}
            {savedCount > 0 ? (
              <span className="min-w-5 rounded-full bg-teal-700 px-1.5 text-center text-xs font-semibold leading-5 tabular-nums text-white">
                {formatNumber(savedCount, locale)}
              </span>
            ) : null}
          </Link>
        </nav>

        <div className="ms-auto">
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
