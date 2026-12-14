"use client";

import Link from "next/link";
import { useLocale } from "@/features/locale";
import { useSavedCount } from "@/features/tenders/hooks/use-saved-count";
import { useTendersQuery } from "@/features/tenders/hooks/use-tenders-query";
import type { Pagination } from "@/hooks/use-pagination";
import { formatNumber } from "@/lib/format";
import { TenderPagination } from "./tender-pagination";

interface ResultsToolbarProps {
  current: "all" | "saved";
  /** Null until data has loaded. */
  pagination: Pagination | null;
}

/** Tabs (All / Saved), the "showing x–y of z" line and the top pagination. */
export function ResultsToolbar({ current, pagination }: ResultsToolbarProps) {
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
        {pagination && pagination.totalItems > 0 ? (
          <p aria-live="polite" className="text-sm tabular-nums text-muted">
            {t("results.summary", {
              from: formatNumber(pagination.firstItem, locale),
              to: formatNumber(pagination.lastItem, locale),
              total: formatNumber(pagination.totalItems, locale),
            })}
          </p>
        ) : null}
        {pagination ? (
          <TenderPagination
            pagination={pagination}
            label={t("pagination.topLabel")}
          />
        ) : null}
      </div>
    </div>
  );
}
