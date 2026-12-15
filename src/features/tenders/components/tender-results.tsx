"use client";

import { RotateCcw, TriangleAlert } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { StateMessage } from "@/components/ui/state-message";
import { useLocale } from "@/features/locale";
import { SaveToast, useSaveFeedback } from "@/features/saved-tenders";
import { useGetTendersQuery } from "@/features/tenders/data/api";
import { useSavedCount } from "@/features/tenders/hooks/use-saved-count";
import type { Tender } from "@/features/tenders/types";
import type { Pagination } from "@/hooks/use-pagination";
import { formatNumber } from "@/lib/format";
import type { Page } from "@/lib/pagination";
import { ROUTES } from "@/lib/routes";
import { TenderListSkeleton } from "./skeletons";
import { TenderCard } from "./tender-card";
import { TenderPagination } from "./tender-pagination";

interface TenderResultsProps {
  current: "all" | "saved";
  page: Page<Tender> | null;
  pagination: Pagination;
  savedIds: ReadonlySet<string>;
  isLoading: boolean;
  empty: ReactNode;
}

export function TenderResults({ current, page, pagination, savedIds, isLoading, empty }: TenderResultsProps) {
  const { t, locale } = useLocale();
  const { isError, isFetching, refetch, data } = useGetTendersQuery();
  const savedCount = useSavedCount();
  const { toast, handleToggle, dismissToast } = useSaveFeedback();
  const ready = !isError && !isLoading && page !== null;

  const tabClass = (active: boolean) =>
    `inline-flex min-h-11 items-center rounded-lg px-4 text-sm font-semibold transition-colors ${
      active ? "bg-brand text-white shadow-sm" : "border border-line bg-white text-brand hover:bg-brand-soft"
    }`;

  let body: ReactNode;
  if (isError) {
    body = (
      <StateMessage
        role="alert"
        tone="danger"
        icon={TriangleAlert}
        title={t("states.error.title")}
        description={t("states.error.description")}
      >
        <Button variant="primary" onClick={() => void refetch()} disabled={isFetching}>
          <RotateCcw
            aria-hidden="true"
            className={`size-4 ${isFetching ? "animate-spin motion-reduce:animate-none" : ""}`}
          />
          {t(isFetching ? "states.error.retrying" : "states.error.retry")}
        </Button>
      </StateMessage>
    );
  } else if (!ready) {
    body = <TenderListSkeleton />;
  } else if (page.totalItems === 0) {
    body = empty;
  } else {
    body = (
      <>
        <ul aria-label={t("results.listLabel")} className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {page.items.map((tender) => (
            <li key={tender.id}>
              <TenderCard tender={tender} saved={savedIds.has(tender.id)} onToggleSaved={handleToggle} />
            </li>
          ))}
        </ul>
        <TenderPagination pagination={pagination} />
      </>
    );
  }

  return (
    <section aria-labelledby="results-heading" className="min-w-0 space-y-5">
      <h2 id="results-heading" className="sr-only">
        {t("results.heading")}
      </h2>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <nav aria-label={t("tabs.label")} className="flex flex-wrap gap-2">
          <Link
            href={ROUTES.tenders}
            aria-current={current === "all" ? "page" : undefined}
            className={tabClass(current === "all")}
          >
            {t("tabs.all", { count: formatNumber(data?.length, locale) })}
          </Link>
          <Link
            href={ROUTES.saved}
            aria-current={current === "saved" ? "page" : undefined}
            className={tabClass(current === "saved")}
          >
            {t("tabs.saved", { count: formatNumber(savedCount, locale) })}
          </Link>
        </nav>

        {ready ? (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {page.totalItems > 0 ? (
              <p aria-live="polite" className="text-sm tabular-nums text-muted">
                {t("results.summary", {
                  from: formatNumber(pagination.firstItem, locale),
                  to: formatNumber(pagination.lastItem, locale),
                  total: formatNumber(pagination.totalItems, locale),
                })}
              </p>
            ) : null}
            <TenderPagination pagination={pagination} label={t("pagination.topLabel")} />
          </div>
        ) : null}
      </div>

      {body}
      <SaveToast toast={toast} onDismiss={dismissToast} />
    </section>
  );
}
