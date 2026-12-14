"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { StateMessage } from "@/components/ui/state-message";
import { buttonClasses } from "@/components/ui/button";
import { useLocale } from "@/features/locale";
import { usePagination } from "@/hooks/use-pagination";
import { useSaveFeedback } from "@/features/saved-tenders";
import { useSavedTenders } from "@/features/saved-tenders";
import { useTenderQueryParams } from "@/features/tenders/hooks/use-tender-query-params";
import { useTendersQuery } from "@/features/tenders/hooks/use-tenders-query";
import { processTenders } from "@/features/tenders/utils/pipeline";
import { DEFAULT_TENDER_QUERY } from "@/features/tenders/utils/query-params";
import { TenderListSkeleton } from "@/features/tenders/components/tender-list-skeleton";
import { SaveToast } from "@/features/saved-tenders";
import { ResultsToolbar } from "@/features/tenders/components/results-toolbar";
import { TenderList } from "@/features/tenders/components/tender-list";
import { TenderPagination } from "@/features/tenders/components/tender-pagination";
import { TendersErrorState } from "@/features/tenders/components/tenders-error-state";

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
  const pagination = usePagination({
    totalItems: processed?.page.totalItems ?? 0,
    page: query.page,
    onPageChange: (page) => update({ page }),
  });

  return (
    <div className="space-y-6">
      <header className="rounded-3xl bg-gradient-to-br from-brand-soft via-white to-brand-soft px-5 py-7 shadow-card sm:px-8">
        <h1 className="text-3xl font-bold leading-snug tracking-tight text-brand-dark">
          {t("savedPage.title")}
        </h1>
        <p className="mt-2 max-w-2xl text-base leading-7 text-muted">{t("savedPage.subtitle")}</p>
      </header>

      <section aria-labelledby="saved-results-heading" className="space-y-5">
        <h2 id="saved-results-heading" className="sr-only">
          {t("results.heading")}
        </h2>
        <ResultsToolbar
          current="saved"
          pagination={!isLoading && processed ? pagination : null}
        />

        {isLoading && !tendersQuery.isError ? (
          <TenderListSkeleton />
        ) : tendersQuery.isError ? (
          <TendersErrorState
            isRetrying={tendersQuery.isFetching}
            onRetry={() => void tendersQuery.refetch()}
          />
        ) : processed && processed.page.totalItems === 0 ? (
          <StateMessage
            icon={Heart}
            title={t("savedPage.emptyTitle")}
            description={t("savedPage.emptyDescription")}
          >
            <Link href="/tenders" className={buttonClasses("primary", "px-6")}>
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
            <TenderPagination pagination={pagination} />
          </>
        ) : null}
      </section>

      <SaveToast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
