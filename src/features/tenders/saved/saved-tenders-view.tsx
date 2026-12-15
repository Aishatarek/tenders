"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { buttonClasses } from "@/components/ui/button";
import { StateMessage } from "@/components/ui/state-message";
import { useLocale } from "@/features/locale";
import { useSavedTenders } from "@/features/saved-tenders";
import { TenderResults } from "@/features/tenders/components/tender-results";
import { useGetTendersQuery } from "@/features/tenders/data/api";
import { useTenderQueryParams } from "@/features/tenders/hooks/use-tender-query-params";
import { processTenders } from "@/features/tenders/utils/pipeline";
import { DEFAULT_TENDER_QUERY } from "@/features/tenders/utils/query-params";
import { usePagination } from "@/hooks/use-pagination";
import { ROUTES } from "@/lib/routes";

export function SavedTendersView() {
  const { t, locale } = useLocale();
  const { query, update } = useTenderQueryParams();
  const { data: tenders, isLoading } = useGetTendersQuery();
  const { savedIds, hydrated } = useSavedTenders();

  const processed = useMemo(
    () =>
      tenders
        ? processTenders(tenders, { ...DEFAULT_TENDER_QUERY, page: query.page }, { locale, savedIds, onlySaved: true })
        : null,
    [tenders, query.page, locale, savedIds],
  );
  const pagination = usePagination({
    totalItems: processed?.page.totalItems ?? 0,
    page: query.page,
    onPageChange: (page) => update({ page }),
  });

  return (
    <TenderResults
      current="saved"
      page={processed?.page ?? null}
      pagination={pagination}
      savedIds={savedIds}
      isLoading={isLoading || !hydrated}
      empty={
        <StateMessage icon={Heart} title={t("savedPage.emptyTitle")} description={t("savedPage.emptyDescription")}>
          <Link href={ROUTES.tenders} className={buttonClasses("primary", "px-6")}>
            {t("savedPage.browse")}
          </Link>
        </StateMessage>
      }
    />
  );
}
