"use client";

import { RotateCcw, SearchX } from "lucide-react";
import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { StateMessage } from "@/components/ui/state-message";
import { useLocale } from "@/features/locale";
import { useSavedTenders } from "@/features/saved-tenders";
import { TenderListSkeleton } from "@/features/tenders/components/skeletons";
import { TenderResults } from "@/features/tenders/components/tender-results";
import { useGetTendersQuery } from "@/features/tenders/data/api";
import { useSavedCount } from "@/features/tenders/hooks/use-saved-count";
import { useTenderQueryParams } from "@/features/tenders/hooks/use-tender-query-params";
import { processTenders } from "@/features/tenders/utils/pipeline";
import { usePagination } from "@/hooks/use-pagination";
import { CategoryChart, StatusChart } from "./charts";
import { Filters } from "./filters";
import { Stats } from "./stats";

export function TenderExplorer() {
  const { t, locale } = useLocale();
  const { query, update, reset } = useTenderQueryParams();
  const { data: tenders, isLoading: tendersLoading, isError } = useGetTendersQuery();
  const { savedIds, hydrated } = useSavedTenders();
  const savedCount = useSavedCount();

  // A `?saved=1` link must wait for saved ids to be restored from storage.
  const isLoading = tendersLoading || (query.savedOnly && !hydrated);

  // One pipeline feeds the list, pagination, stats and charts, so they always agree.
  const processed = useMemo(
    () => (tenders ? processTenders(tenders, query, { locale, savedIds }) : null),
    [tenders, query, locale, savedIds],
  );
  const pagination = usePagination({
    totalItems: processed?.page.totalItems ?? 0,
    page: query.page,
    onPageChange: (page) => update({ page }),
  });
  const ready = isLoading ? null : processed;

  return (
    <div className="space-y-6">
      {ready ? (
        <>
          <Stats summary={ready.summary} />
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            <CategoryChart counts={ready.categoryCounts} />
            <StatusChart counts={ready.statusCounts} />
          </div>
        </>
      ) : isError ? null : (
        <DashboardSkeleton />
      )}

      <Filters query={query} onChange={update} onReset={reset} />

      <TenderResults
        current="all"
        page={ready?.page ?? null}
        pagination={pagination}
        savedIds={savedIds}
        isLoading={isLoading}
        empty={
          <StateMessage
            icon={SearchX}
            title={t("states.empty.title")}
            description={t(
              query.savedOnly && savedCount === 0 ? "states.empty.noSaved" : "states.empty.description",
            )}
          >
            <Button variant="primary" onClick={reset}>
              <RotateCcw aria-hidden="true" className="size-4" strokeWidth={1.75} />
              {t("states.empty.reset")}
            </Button>
          </StateMessage>
        }
      />
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-20 rounded-xl" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Skeleton className="h-64 rounded-xl" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
    </>
  );
}

export function ExplorerSkeleton() {
  return (
    <div className="space-y-6">
      <DashboardSkeleton />
      <Skeleton className="h-60 rounded-xl" />
      <TenderListSkeleton />
    </div>
  );
}
