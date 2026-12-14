"use client";

import { Bookmark } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { StateMessage } from "@/components/ui/state-message";
import { buttonClasses } from "@/components/ui/button";
import { useLocale } from "@/features/locale";
import { useSaveFeedback } from "@/features/saved-tenders";
import { useSavedTenders } from "@/features/saved-tenders";
import { useTenderQueryParams } from "@/features/tenders/hooks/use-tender-query-params";
import { useTendersQuery } from "@/features/tenders/hooks/use-tenders-query";
import { processTenders } from "@/features/tenders/utils/pipeline";
import { DEFAULT_TENDER_QUERY } from "@/features/tenders/utils/query-params";
import { TenderListSkeleton } from "./explorer-skeletons";
import { SaveToast } from "@/features/saved-tenders";
import { TenderList } from "./tender-list";
import { TenderPagination } from "./tender-pagination";
import { TendersErrorState } from "./tenders-error-state";

/** `/tenders/saved`: the saved subset of the same dataset, reusing the list, cards and pagination. */
export function SavedTendersView() {
  const { t, locale } = useLocale();
  const { query, update } = useTenderQueryParams();
  const tendersQuery = useTendersQuery();
  const { savedIds, hydrated } = useSavedTenders();
  const { toast, handleToggle, dismissToast } = useSaveFeedback();

  const tenders = tendersQuery.data;
  const processed = useMemo(
    () =>
      tenders
        ? processTenders(
            tenders,
            { ...DEFAULT_TENDER_QUERY, savedOnly: true, page: query.page },
            { locale, savedIds },
          )
        : null,
    [tenders, query.page, locale, savedIds],
  );

  const isLoading = tendersQuery.isPending || !hydrated;

  return (
    <div>
      <div className="border-t-2 border-ink pt-5">
        <h1 className="max-w-3xl text-3xl font-bold leading-[1.25] tracking-tight sm:text-4xl sm:leading-[1.2]">
          {t("savedPage.title")}
        </h1>
        <p className="mt-2 max-w-2xl text-base leading-7 text-muted">{t("savedPage.subtitle")}</p>
      </div>

      <section aria-labelledby="saved-results-heading" className="mt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-ink pb-2">
          <h2 id="saved-results-heading" className="text-2xl font-semibold">
            {t("results.heading")}
          </h2>
          {processed && hydrated && processed.page.totalItems > 0 ? (
            <p aria-live="polite" className="text-sm tabular-nums text-muted">
              {t("results.summary", {
                from: processed.page.firstItem,
                to: processed.page.lastItem,
                total: processed.page.totalItems,
              })}
            </p>
          ) : null}
        </div>

        {isLoading && !tendersQuery.isError ? (
          <TenderListSkeleton />
        ) : tendersQuery.isError ? (
          <TendersErrorState
            isRetrying={tendersQuery.isFetching}
            onRetry={() => void tendersQuery.refetch()}
          />
        ) : processed && processed.page.totalItems === 0 ? (
          <StateMessage
            icon={Bookmark}
            title={t("savedPage.emptyTitle")}
            description={t("savedPage.emptyDescription")}
          >
            <Link href="/tenders" className={buttonClasses("primary")}>
              {t("savedPage.browse")}
            </Link>
          </StateMessage>
        ) : processed ? (
          <>
            <TenderList
              tenders={processed.page.items}
              savedIds={savedIds}
              onToggleSaved={handleToggle}
            />
            <TenderPagination
              page={processed.page.page}
              totalPages={processed.page.totalPages}
              onPageChange={(page) => update({ page })}
            />
          </>
        ) : null}
      </section>

      <SaveToast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
