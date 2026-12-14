"use client";

import { RotateCcw, SearchX } from "lucide-react";
import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { StateMessage } from "@/components/ui/state-message";
import { useLocale } from "@/features/locale";
import { usePagination } from "@/hooks/use-pagination";
import { SaveToast, useSaveFeedback, useSavedTenders } from "@/features/saved-tenders";
import { useSavedCount } from "@/features/tenders/hooks/use-saved-count";
import { useTenderQueryParams } from "@/features/tenders/hooks/use-tender-query-params";
import { useTendersQuery } from "@/features/tenders/hooks/use-tenders-query";
import { processTenders } from "@/features/tenders/utils/pipeline";
import { CategoryChart } from "./category-chart";
import { StatusChart } from "./status-chart";
import { TenderSearchCard } from "./tender-search-card";
import { TenderListSkeleton } from "@/features/tenders/components/tender-list-skeleton";
import { ChartSkeleton, StatsSkeleton } from "./explorer-skeletons";
import { ResultsToolbar } from "@/features/tenders/components/results-toolbar";
import { TenderFilters } from "./tender-filters";
import { TenderList } from "@/features/tenders/components/tender-list";
import { TenderPagination } from "@/features/tenders/components/tender-pagination";
import { TenderStats } from "./tender-stats";
import { TendersErrorState } from "@/features/tenders/components/tenders-error-state";
import { TendersHero } from "./tenders-hero";

export function TenderExplorer() {
  const { t, locale } = useLocale();
  const { query, update, reset } = useTenderQueryParams();
  const tendersQuery = useTendersQuery();
  const { savedIds, hydrated } = useSavedTenders();
  const savedCount = useSavedCount();
  const { toast, handleToggle: handleToggleSaved, dismissToast } = useSaveFeedback();

  const tenders = tendersQuery.data;
  // A `?saved=1` link must wait for saved ids to be restored from storage.
  const isLoading = tendersQuery.isPending || (query.savedOnly && !hydrated);

  // One pipeline feeds the list, pagination, stats and chart, so they always agree.
  const processed = useMemo(
    () => (tenders ? processTenders(tenders, query, { locale, savedIds }) : null),
    [tenders, query, locale, savedIds],
  );

  const pagination = usePagination({
    totalItems: processed?.page.totalItems ?? 0,
    page: query.page,
    onPageChange: (page) => update({ page }),
  });

  return (
    <div className="space-y-6">
      <TendersHero />

      {isLoading ? (
        <StatsSkeleton />
      ) : processed ? (
        <TenderStats summary={processed.summary} />
      ) : null}

      <div className="grid items-stretch gap-6 lg:grid-cols-2">
        {isLoading ? (
          <>
            <ChartSkeleton />
            <ChartSkeleton />
          </>
        ) : processed ? (
          <>
            <CategoryChart counts={processed.categoryCounts} />
            <StatusChart counts={processed.statusCounts} />
          </>
        ) : null}
      </div>

      <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <TenderSearchCard search={query.search} onSearch={(search) => update({ search }, "replace")} />
        <TenderFilters query={query} onChange={update} onReset={reset} />
      </div>

      <section aria-labelledby="results-heading" className="min-w-0 space-y-5">
        <h2 id="results-heading" className="sr-only">
          {t("results.heading")}
        </h2>
        <ResultsToolbar
          current="all"
          pagination={!isLoading && processed ? pagination : null}
        />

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
              <RotateCcw aria-hidden="true" className="size-4" strokeWidth={1.75} />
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
            <TenderPagination pagination={pagination} />
          </>
        ) : null}
      </section>

      <SaveToast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
