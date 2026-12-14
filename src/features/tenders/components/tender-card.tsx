"use client";

import { ArrowRight, CalendarDays, Landmark, MapPin } from "lucide-react";
import { useState } from "react";
import { useLocale } from "@/features/locale";
import { SaveTenderButton } from "@/features/saved-tenders";
import type { Tender } from "@/features/tenders/types";
import { formatCurrency, formatDate } from "@/lib/format";
import { CATEGORY_THEME } from "./category-theme";
import { TenderDetailsDialog } from "./tender-details-dialog";
import { TenderStatusBadge } from "./tender-status-badge";

interface TenderCardProps {
  tender: Tender;
  saved: boolean;
  onToggleSaved: (tenderId: string) => void;
}

/** The category tile stands in for a photo: the dataset has no images. */
export function CategoryTile({ tender, className = "" }: { tender: Tender; className?: string }) {
  const { t } = useLocale();
  const theme = CATEGORY_THEME[tender.category];
  const Icon = theme.icon;
  return (
    <div
      className={`flex items-center gap-3 rounded-xl px-4 ${className}`}
      style={{ backgroundColor: theme.tint, color: theme.ink }}
    >
      <Icon aria-hidden="true" className="size-9 shrink-0" strokeWidth={1.5} />
      <span className="text-sm font-bold">{t(`categories.${tender.category}`)}</span>
    </div>
  );
}

export function TenderCard({ tender, saved, onToggleSaved }: TenderCardProps) {
  const { t, locale } = useLocale();
  const [detailsOpen, setDetailsOpen] = useState(false);
  const urgent = tender.status === "closing_soon";

  return (
    <article className="flex h-full flex-col rounded-2xl bg-white p-4 shadow-card transition-shadow hover:shadow-lift">
      <div className="flex items-center justify-between gap-2">
        <TenderStatusBadge status={tender.status} />
        <SaveTenderButton tenderId={tender.id} saved={saved} onToggle={onToggleSaved} />
      </div>

      <CategoryTile tender={tender} className="mt-3 h-24" />

      <p className="mt-3 text-xs font-semibold tabular-nums text-muted">
        <bdi>{tender.id}</bdi>
      </p>
      <h3 className="mt-1 line-clamp-2 min-h-[3.25rem] text-base font-bold leading-relaxed">
        {tender.title[locale]}
      </h3>

      <ul className="mt-2 space-y-1.5 text-sm text-muted">
        <li className="flex items-start gap-2">
          <Landmark aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" strokeWidth={1.75} />
          <span className="min-w-0">
            <span className="sr-only">{t("tender.agency")}: </span>
            {tender.agency[locale]}
          </span>
        </li>
        <li className="flex items-center gap-2">
          <MapPin aria-hidden="true" className="size-4 shrink-0 text-brand" strokeWidth={1.75} />
          <span>
            <span className="sr-only">{t("tender.region")}: </span>
            {t(`regions.${tender.region}`)}
          </span>
        </li>
      </ul>

      <p className="mt-3 text-sm font-semibold tabular-nums">
        <span className="sr-only">{t("tender.value")}: </span>
        {formatCurrency(tender.estimatedValue, tender.currency, locale)}
      </p>

      <div className="mt-auto pt-4">
        <p
          className={`flex items-center gap-2 border-t border-line pt-3 text-sm ${
            urgent ? "font-semibold text-amber-800" : "text-muted"
          }`}
        >
          <CalendarDays aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
          <span>
            {t("tender.deadline")}: <span className="tabular-nums">{formatDate(tender.deadline, locale)}</span>
          </span>
        </p>
        <button
          type="button"
          onClick={() => setDetailsOpen(true)}
          aria-label={t("tender.viewAria", { id: tender.id })}
          className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-brand/40 text-sm font-semibold text-brand transition-colors hover:bg-brand-soft"
        >
          {t("details.view")}
          <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" strokeWidth={1.75} />
        </button>
      </div>

      {detailsOpen ? (
        <TenderDetailsDialog
          tender={tender}
          saved={saved}
          onToggleSaved={onToggleSaved}
          onClose={() => setDetailsOpen(false)}
        />
      ) : null}
    </article>
  );
}
