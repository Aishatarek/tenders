"use client";

import { ArrowRight, CalendarDays, Landmark, MapPin, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLocale } from "@/features/locale";
import { SaveTenderButton } from "@/features/saved-tenders";
import type { Tender } from "@/features/tenders/types";
import { formatCurrency, formatDate } from "@/lib/format";
import { TenderStatusBadge } from "./tender-status-badge";
import { CATEGORY_THEME } from "./theme";

interface TenderCardProps {
  tender: Tender;
  saved: boolean;
  onToggleSaved: (tenderId: string) => void;
}

export function TenderCard({ tender, saved, onToggleSaved }: TenderCardProps) {
  const { t, locale } = useLocale();
  const [detailsOpen, setDetailsOpen] = useState(false);
  const viewButton = useRef<HTMLButtonElement>(null);
  const urgent = tender.status === "closing_soon";
  const theme = CATEGORY_THEME[tender.category];
  const CategoryIcon = theme.icon;

  return (
    <article className="flex h-full flex-col rounded-xl bg-white p-4 shadow-card transition-shadow hover:shadow-lift">
      <div className="flex items-center justify-between gap-2">
        <TenderStatusBadge status={tender.status} />
        <SaveTenderButton tenderId={tender.id} saved={saved} onToggle={onToggleSaved} />
      </div>

      <div className="mt-3 flex h-20 items-center gap-3 rounded-lg bg-canvas px-4 text-brand-dark">
        <CategoryIcon aria-hidden="true" className="size-8 shrink-0" strokeWidth={1.5} />
        <span className="text-sm font-semibold">{t(`categories.${tender.category}`)}</span>
      </div>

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
          ref={viewButton}
          type="button"
          onClick={() => setDetailsOpen(true)}
          aria-label={t("tender.viewAria", { id: tender.id })}
          className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-brand/40 text-sm font-semibold text-brand transition-colors hover:bg-brand-soft"
        >
          {t("details.view")}
          <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" strokeWidth={1.75} />
        </button>
      </div>

      {detailsOpen ? (
        <DetailsDialog
          tender={tender}
          saved={saved}
          onToggleSaved={onToggleSaved}
          onClose={() => {
            setDetailsOpen(false);
            viewButton.current?.focus();
          }}
        />
      ) : null}
    </article>
  );
}

function DetailsDialog({
  tender,
  saved,
  onToggleSaved,
  onClose,
}: TenderCardProps & { onClose: () => void }) {
  const { t, locale } = useLocale();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const facts: [string, ReactNode][] = [
    [t("tender.reference"), <bdi key="id">{tender.id}</bdi>],
    [t("tender.agency"), tender.agency[locale]],
    [t("tender.category"), t(`categories.${tender.category}`)],
    [t("tender.region"), t(`regions.${tender.region}`)],
    [t("tender.published"), formatDate(tender.publishedAt, locale)],
    [t("tender.deadline"), formatDate(tender.deadline, locale)],
    [t("tender.value"), formatCurrency(tender.estimatedValue, tender.currency, locale)],
  ];

  return (
    <dialog
      ref={ref}
      aria-labelledby={`details-title-${tender.id}`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) ref.current?.close();
      }}
      className="m-auto w-[min(40rem,calc(100%-2rem))] rounded-xl bg-white p-0 text-ink shadow-lift backdrop:bg-ink/50"
    >
      <div className="max-h-[85dvh] overflow-y-auto p-5 sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <TenderStatusBadge status={tender.status} />
          <div className="flex items-center gap-1">
            <SaveTenderButton tenderId={tender.id} saved={saved} onToggle={onToggleSaved} />
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label={t("details.close")}
              className="-m-1.5 flex size-11 items-center justify-center rounded-full text-muted hover:bg-brand-soft hover:text-brand"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>

        <h2 id={`details-title-${tender.id}`} className="mt-3 text-xl font-bold leading-relaxed">
          {tender.title[locale]}
        </h2>
        <p className="mt-3 text-sm leading-7 text-muted">{tender.description[locale]}</p>

        <dl className="mt-5 grid gap-x-6 gap-y-3 rounded-lg bg-canvas p-4 sm:grid-cols-2">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-muted">{label}</dt>
              <dd className="mt-0.5 text-sm font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </dialog>
  );
}
