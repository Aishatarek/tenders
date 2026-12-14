"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/features/locale";
import { useSavedCount } from "@/features/tenders/hooks/use-saved-count";
import { formatNumber } from "@/lib/format";
import { LanguageSwitcher } from "./language-switcher";

export function AppHeader() {
  const { t, locale } = useLocale();
  const pathname = usePathname();
  const savedCount = useSavedCount();
  const onSavedPage = pathname.startsWith("/tenders/saved");

  const linkClass = (active: boolean) =>
    `inline-flex min-h-11 items-center gap-1.5 border-b-2 px-0.5 text-sm font-semibold transition-colors ${
      active
        ? "border-accent text-ink"
        : "border-transparent text-muted hover:text-ink"
    }`;

  return (
    <header className="bg-paper">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-8 gap-y-0 px-4 sm:px-6 lg:px-8">
        <Link href="/tenders" className="flex min-h-14 flex-col justify-center py-1.5">
          <span className="font-display text-xl font-bold leading-none tracking-tight">
            {t("brand.name")}
          </span>
          <span className="mt-1 hidden text-xs text-muted md:block">{t("brand.tagline")}</span>
        </Link>

        {/* Own row on phones (order-last), inline from `sm` up. */}
        <nav
          aria-label={t("header.navigationLabel")}
          className="order-last flex w-full items-center gap-6 sm:order-none sm:w-auto"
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
              <span className="tabular-nums text-accent">({formatNumber(savedCount, locale)})</span>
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
