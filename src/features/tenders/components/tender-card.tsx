"use client";

import { SaveTenderButton } from "@/features/saved-tenders";
import { useLocale } from "@/features/locale";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Tender } from "@/features/tenders/types";
import { TenderStatusBadge } from "./tender-status-badge";

interface TenderCardProps {
  tender: Tender;
  saved: boolean;
  onToggleSaved: (tenderId: string) => void;
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-0.5 text-sm font-semibold tabular-nums">{children}</dd>
    </div>
  );
}

/** One entry in the tender register: reference line, title, agency, then the key facts. */
export function TenderCard({ tender, saved, onToggleSaved }: TenderCardProps) {
  const { t, locale } = useLocale();
  const urgent = tender.status === "closing_soon";

  return (
    <article className="grid gap-x-10 gap-y-4 py-7 md:grid-cols-[minmax(0,1fr)_12rem]">
      <div className="min-w-0">
        <div className="flex items-start justify-between gap-3">
          <p className="flex flex-wrap items-center gap-x-2 text-xs text-muted">
            <bdi className="font-semibold tabular-nums text-ink">{tender.id}</bdi>
            <span aria-hidden="true">/</span>
            <span>{t(`categories.${tender.category}`)}</span>
            <span aria-hidden="true">/</span>
            <span>{t(`regions.${tender.region}`)}</span>
          </p>
          <SaveTenderButton tenderId={tender.id} saved={saved} onToggle={onToggleSaved} />
        </div>

        <h3 className="mt-1 text-2xl font-semibold leading-snug sm:text-[1.65rem]">
          {tender.title[locale]}
        </h3>
        <p className="mt-1.5 text-sm font-medium">
          <span className="sr-only">{t("tender.agency")}: </span>
          {tender.agency[locale]}
        </p>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted">
          {tender.description[locale]}
        </p>
      </div>

      <dl className="grid grid-cols-2 content-start gap-x-6 gap-y-3 border-t border-rule pt-4 md:grid-cols-1 md:border-s md:border-t-0 md:ps-6 md:pt-1">
        <Fact label={t("tender.status")}>
          <TenderStatusBadge status={tender.status} />
        </Fact>
        <Fact label={t("tender.deadline")}>
          <span className={urgent ? "text-accent" : ""}>{formatDate(tender.deadline, locale)}</span>
        </Fact>
        <Fact label={t("tender.value")}>
          {formatCurrency(tender.estimatedValue, tender.currency, locale)}
        </Fact>
      </dl>
    </article>
  );
}
