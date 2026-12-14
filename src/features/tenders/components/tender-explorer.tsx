"use client";

import { RotateCcw, SearchX, TriangleAlert } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { StateMessage } from "@/components/ui/state-message";
import { useLocale } from "@/contexts/locale-context";
import { useSavedTenders } from "../hooks/use-saved-tenders";
import { useTenderQueryParams } from "../hooks/use-tender-query-params";
import { useTendersQuery } from "../hooks/use-tenders-query";
import { processTenders } from "../utils/process-tenders";
import { CategoryChart } from "./category-chart";
import { ChartSkeleton, TenderListSkeleton } from "./explorer-skeletons";
import { SaveToast, type SaveToastState } from "./save-toast";
import { TenderFilters } from "./tender-filters";
import { TenderList } from "./tender-list";
import { TenderPagination } from "./tender-pagination";

export function TenderExplorer() {
  const { t, locale } = useLocale();
  const { query, update, reset } = useTenderQueryParams();
  const tendersQuery = useTendersQuery();
  const { savedIds, toggle } = useSavedTenders();
  const [toast, setToast] = useState<SaveToastState | null>(null);

  const tenders = tendersQuery.data;

  // One pipeline feeds the list, pagination and chart, so they always agree.
  const processed = useMemo(
    () => (tenders ? processTenders(tenders, query, { locale, savedIds }) : null),
    [tenders, query, locale, savedIds],
  );
  // Count only ids that still exist, so the badge matches the "saved only" list.
  const savedCount = useMemo(
    () => (tenders ? tenders.filter((tender) => savedIds.has(tender.id)).length : 0),
    [tenders, savedIds],
  );

  const handleToggleSaved = useCallback(
    (tenderId: string) => {
      const saved = toggle(tenderId);
      setToast({ key: Date.now(), tenderId, saved });
    },
    [toggle],
  );
  const dismissToast = useCallback(() => setToast(null), []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {t("page.title")}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
          {t("page.subtitle")}
        </p>
      </div>

      <TenderFilters query={query} savedCount={savedCount} onChange={update} onReset={reset} />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <section aria-labelledby="results-heading" className="order-2 min-w-0 lg:order-1">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 id="results-heading" className="text-lg font-semibold text-slate-900">
              {t("results.heading")}
            </h2>
            {processed && processed.page.totalItems > 0 ? (
              <p aria-live="polite" className="text-sm text-slate-600">
                {t("results.summary", {
                  from: processed.page.firstItem,
                  to: processed.page.lastItem,
                  total: processed.page.totalItems,
                })}
              </p>
            ) : null}
          </div>

          {tendersQuery.isPending ? (
            <TenderListSkeleton />
          ) : tendersQuery.isError ? (
            <StateMessage
              role="alert"
              tone="danger"
              icon={TriangleAlert}
              title={t("states.error.title")}
              description={t("states.error.description")}
            >
              <Button
                variant="primary"
                onClick={() => void tendersQuery.refetch()}
                disabled={tendersQuery.isFetching}
              >
                <RotateCcw
                  aria-hidden="true"
                  className={`size-4 ${tendersQuery.isFetching ? "animate-spin motion-reduce:animate-none" : ""}`}
                />
                {t(tendersQuery.isFetching ? "states.error.retrying" : "states.error.retry")}
              </Button>
            </StateMessage>
          ) : processed && processed.page.totalItems === 0 ? (
            <StateMessage
              icon={SearchX}
              title={t("states.empty.title")}
              description={t(
                query.savedOnly && savedCount === 0
                  ? "states.empty.noSaved"
                  : "states.empty.description",
              )}
            >
              <Button variant="primary" onClick={reset}>
                <RotateCcw aria-hidden="true" className="size-4" />
                {t("states.empty.reset")}
              </Button>
            </StateMessage>
          ) : processed ? (
            <>
              <TenderList
                tenders={processed.page.items}
                savedIds={savedIds}
                onToggleSaved={handleToggleSaved}
              />
              <TenderPagination
                page={processed.page.page}
                totalPages={processed.page.totalPages}
                onPageChange={(page) => update({ page })}
              />
            </>
          ) : null}
        </section>

        <aside className="order-1 min-w-0 lg:sticky lg:top-24 lg:order-2">
          {tendersQuery.isPending ? (
            <ChartSkeleton />
          ) : processed ? (
            <CategoryChart counts={processed.categoryCounts} />
          ) : null}
        </aside>
      </div>

      <SaveToast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
