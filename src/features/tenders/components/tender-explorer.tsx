"use client";

import { RotateCcw, SearchX } from "lucide-react";
import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { StateMessage } from "@/components/ui/state-message";
import { useLocale } from "@/contexts/locale-context";
import { useSaveFeedback } from "@/features/saved-tenders";
import { useSavedTenders } from "@/features/saved-tenders";
import { useTenderQueryParams } from "@/features/tenders/hooks/use-tender-query-params";
import { useTendersQuery } from "@/features/tenders/hooks/use-tenders-query";
import { processTenders } from "@/features/tenders/utils/pipeline";
import { CategoryChart } from "./category-chart";
import { ChartSkeleton, TenderListSkeleton } from "./explorer-skeletons";
import { SaveToast } from "@/features/saved-tenders";
import { TenderFilters } from "./tender-filters";
import { TenderList } from "./tender-list";
import { TenderPagination } from "./tender-pagination";
import { TendersErrorState } from "./tenders-error-state";

export function TenderExplorer() {
  const { t, locale } = useLocale();
  const { query, update, reset } = useTenderQueryParams();
  const tendersQuery = useTendersQuery();
  const { savedIds, hydrated } = useSavedTenders();
  const { toast, handleToggle: handleToggleSaved, dismissToast } = useSaveFeedback();

  const tenders = tendersQuery.data;
  // The "saved only" view must wait for saved ids to be restored from storage.
  const isLoading = tendersQuery.isPending || (query.savedOnly && !hydrated);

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

          {isLoading ? (
            <TenderListSkeleton />
          ) : tendersQuery.isError ? (
            <TendersErrorState
              isRetrying={tendersQuery.isFetching}
              onRetry={() => void tendersQuery.refetch()}
            />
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
          {isLoading ? (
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
