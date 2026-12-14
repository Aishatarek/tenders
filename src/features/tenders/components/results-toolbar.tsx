"use client";

import Link from "next/link";
import { useLocale } from "@/features/locale";
import { useSavedCount } from "@/features/tenders/hooks/use-saved-count";
import { useTendersQuery } from "@/features/tenders/hooks/use-tenders-query";
import type { Page } from "@/features/tenders/utils/paginate";
import { formatNumber } from "@/lib/format";
import { TenderPagination } from "./tender-pagination";

interface ResultsToolbarProps {
  current: "all" | "saved";
  /** The visible page; null until data has loaded. */
  page: Page<unknown> | null;
  onPageChange: (page: number) => void;
}

/** Tabs (All / Saved), the "showing x–y of z" line and the top pagination. */
export function ResultsToolbar({ current, page, onPageChange }: ResultsToolbarProps) {
  const { t, locale } = useLocale();
  const allCount = useTendersQuery().data?.length;
  const savedCount = useSavedCount();

  const tabClass = (active: boolean) =>
    `inline-flex min-h-11 items-center rounded-xl px-4 text-sm font-semibold transition-colors ${
      active ? "bg-brand text-white shadow-sm" : "border border-line bg-white text-brand hover:bg-brand-soft"
    }`;

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <nav aria-label={t("tabs.label")} className="flex flex-wrap gap-2">
        <Link
          href="/tenders"
          aria-current={current === "all" ? "page" : undefined}
          className={tabClass(current === "all")}
        >
          {t("tabs.all", { count: formatNumber(allCount, locale) })}
        </Link>
        <Link
          href="/tenders/saved"
          aria-current={current === "saved" ? "page" : undefined}
          className={tabClass(current === "saved")}
        >
          {t("tabs.saved", { count: formatNumber(savedCount, locale) })}
        </Link>
      </nav>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        {page && page.totalItems > 0 ? (
          <p aria-live="polite" className="text-sm tabular-nums text-muted">
            {t("results.summary", {
              from: formatNumber(page.firstItem, locale),
              to: formatNumber(page.lastItem, locale),
              total: formatNumber(page.totalItems, locale),
            })}
          </p>
        ) : null}
        {page ? (
          <TenderPagination
            page={page.page}
            totalPages={page.totalPages}
            onPageChange={onPageChange}
            label={t("pagination.topLabel")}
          />
        ) : null}
      </div>
    </div>
  );
}
