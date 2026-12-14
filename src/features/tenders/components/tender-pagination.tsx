"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale } from "@/contexts/locale-context";
import { formatNumber } from "@/lib/format";
import { getPageWindow } from "@/features/tenders/utils/paginate";

interface TenderPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const NAV_BUTTON =
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-400 disabled:hover:bg-white";

export function TenderPagination({ page, totalPages, onPageChange }: TenderPaginationProps) {
  const { t, locale } = useLocale();
  if (totalPages <= 1) return null;

  return (
    <nav aria-label={t("pagination.label")} className="mt-6 flex items-center justify-between gap-2">
      <button
        type="button"
        className={NAV_BUTTON}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        aria-label={t("pagination.previous")}
      >
        {/* Mirrored in RTL so the arrow always points toward "previous". */}
        <ChevronLeft aria-hidden="true" className="size-4 rtl:rotate-180" />
        <span className="hidden sm:inline">{t("pagination.previous")}</span>
      </button>

      <p className="text-sm text-slate-600 sm:hidden" aria-live="polite">
        {t("pagination.pageOf", { page, total: totalPages })}
      </p>

      <ol className="hidden items-center gap-1 sm:flex">
        {getPageWindow(page, totalPages).map((item) =>
          typeof item === "number" ? (
            <li key={item}>
              <button
                type="button"
                onClick={() => onPageChange(item)}
                aria-label={t("pagination.page", { page: item })}
                aria-current={item === page ? "page" : undefined}
                className={`min-h-11 min-w-11 rounded-lg px-3 text-sm font-medium tabular-nums transition-colors ${
                  item === page
                    ? "bg-teal-700 text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {formatNumber(item, locale)}
              </button>
            </li>
          ) : (
            <li key={item} aria-hidden="true" className="px-1 text-slate-400">
              …
            </li>
          ),
        )}
      </ol>

      <button
        type="button"
        className={NAV_BUTTON}
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        aria-label={t("pagination.next")}
      >
        <span className="hidden sm:inline">{t("pagination.next")}</span>
        <ChevronRight aria-hidden="true" className="size-4 rtl:rotate-180" />
      </button>
    </nav>
  );
}
