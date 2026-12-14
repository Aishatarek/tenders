"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocale } from "@/features/locale";
import { formatNumber } from "@/lib/format";
import { getPageWindow } from "@/features/tenders/utils/paginate";

interface TenderPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const STEP =
  "inline-flex min-h-11 items-center gap-2 px-1 text-sm font-semibold transition-colors hover:text-accent disabled:cursor-not-allowed disabled:text-rule disabled:hover:text-rule";

export function TenderPagination({ page, totalPages, onPageChange }: TenderPaginationProps) {
  const { t, locale } = useLocale();
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label={t("pagination.label")}
      className="flex items-center justify-between gap-2 border-t border-ink pt-3"
    >
      <button
        type="button"
        className={STEP}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        aria-label={t("pagination.previous")}
      >
        {/* Points left in LTR, right in RTL: always toward "previous". */}
        <ArrowLeft aria-hidden="true" className="size-4 rtl:rotate-180" strokeWidth={1.75} />
        <span className="hidden sm:inline">{t("pagination.previous")}</span>
      </button>

      <p className="text-sm tabular-nums text-muted sm:hidden" aria-live="polite">
        {t("pagination.pageOf", { page, total: totalPages })}
      </p>

      <ol className="hidden items-center sm:flex">
        {getPageWindow(page, totalPages).map((item) =>
          typeof item === "number" ? (
            <li key={item}>
              <button
                type="button"
                onClick={() => onPageChange(item)}
                aria-label={t("pagination.page", { page: item })}
                aria-current={item === page ? "page" : undefined}
                className={`min-h-11 min-w-11 px-2 text-sm tabular-nums transition-colors ${
                  item === page
                    ? "font-bold text-ink underline decoration-accent decoration-2 underline-offset-8"
                    : "text-muted hover:text-ink"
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
        <span className="hidden sm:inline">{t("pagination.next")}</span>
        <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" strokeWidth={1.75} />
      </button>
    </nav>
  );
}
