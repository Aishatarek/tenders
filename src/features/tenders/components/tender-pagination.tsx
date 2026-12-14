"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale } from "@/features/locale";
import { getPageWindow } from "@/features/tenders/utils/paginate";
import { formatNumber } from "@/lib/format";

interface TenderPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  /** Distinguishes the two pagination landmarks on one page. */
  label?: string;
}

const STEP =
  "inline-flex size-11 items-center justify-center rounded-xl border border-line bg-white text-ink transition-colors hover:bg-brand-soft disabled:cursor-not-allowed disabled:text-muted/40 disabled:hover:bg-white";

export function TenderPagination({ page, totalPages, onPageChange, label }: TenderPaginationProps) {
  const { t, locale } = useLocale();
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label={label ?? t("pagination.label")}
      className="flex items-center justify-center gap-1.5"
    >
      <button
        type="button"
        className={STEP}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        aria-label={t("pagination.previous")}
      >
        {/* Points toward "previous" in both directions. */}
        <ChevronLeft aria-hidden="true" className="size-5 rtl:rotate-180" />
      </button>

      <p className="px-2 text-sm tabular-nums text-muted sm:hidden" aria-live="polite">
        {t("pagination.pageOf", { page, total: totalPages })}
      </p>

      <ol className="hidden items-center gap-1.5 sm:flex">
        {getPageWindow(page, totalPages).map((item) =>
          typeof item === "number" ? (
            <li key={item}>
              <button
                type="button"
                onClick={() => onPageChange(item)}
                aria-label={t("pagination.page", { page: item })}
                aria-current={item === page ? "page" : undefined}
                className={`size-11 rounded-xl text-sm font-semibold tabular-nums transition-colors ${
                  item === page
                    ? "bg-brand text-white shadow-sm"
                    : "border border-line bg-white text-ink hover:bg-brand-soft"
                }`}
              >
                {formatNumber(item, locale)}
              </button>
            </li>
          ) : (
            <li key={item} aria-hidden="true" className="px-1 text-muted">
              …
            </li>
          ),
        )}
      </ol>

      <button
        type="button"
        className={STEP}
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        aria-label={t("pagination.next")}
      >
        <ChevronRight aria-hidden="true" className="size-5 rtl:rotate-180" />
      </button>
    </nav>
  );
}
