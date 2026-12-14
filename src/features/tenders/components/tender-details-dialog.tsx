"use client";

import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useLocale } from "@/features/locale";
import { SaveTenderButton } from "@/features/saved-tenders";
import type { Tender } from "@/features/tenders/types";
import { formatCurrency, formatDate } from "@/lib/format";
import { TenderStatusBadge } from "./tender-status-badge";

interface TenderDetailsDialogProps {
  tender: Tender;
  saved: boolean;
  onToggleSaved: (tenderId: string) => void;
  onClose: () => void;
}

/** Native modal dialog: focus trapping, Escape and the backdrop come from the browser. */
export function TenderDetailsDialog({
  tender,
  saved,
  onToggleSaved,
  onClose,
}: TenderDetailsDialogProps) {
  const { t, locale } = useLocale();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const facts: [string, React.ReactNode][] = [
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
      className="m-auto w-[min(40rem,calc(100%-2rem))] rounded-2xl bg-white p-0 text-ink shadow-lift backdrop:bg-ink/50"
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

        <dl className="mt-5 grid gap-x-6 gap-y-3 rounded-xl bg-canvas p-4 sm:grid-cols-2">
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
