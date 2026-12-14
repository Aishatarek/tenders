"use client";

import { Banknote, Building2, CalendarClock, MapPin, type LucideIcon } from "lucide-react";
import { useLocale } from "@/contexts/locale-context";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Tender } from "@/features/tenders/types";
import { SaveTenderButton } from "@/features/saved-tenders";
import { TenderStatusBadge } from "./tender-status-badge";

interface TenderCardProps {
  tender: Tender;
  saved: boolean;
  onToggleSaved: (tenderId: string) => void;
}

function MetaItem({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-slate-400" />
      <div className="min-w-0">
        <dt className="text-xs text-slate-500">{label}</dt>
        <dd className="text-sm font-medium text-slate-900">{value}</dd>
      </div>
    </div>
  );
}

export function TenderCard({ tender, saved, onToggleSaved }: TenderCardProps) {
  const { t, locale } = useLocale();

  return (
    <article
      className={`rounded-xl border bg-white p-4 shadow-sm transition-colors sm:p-5 ${
        saved ? "border-teal-600/50" : "border-slate-200 hover:border-slate-300"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <bdi className="text-xs font-medium tabular-nums text-slate-500">{tender.id}</bdi>
            <TenderStatusBadge status={tender.status} />
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
              {t(`categories.${tender.category}`)}
            </span>
          </div>
          <h3 className="mt-2.5 text-base font-semibold leading-snug text-slate-900 sm:text-lg">
            {tender.title[locale]}
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
            <Building2 aria-hidden="true" className="size-4 shrink-0 text-slate-400" />
            <span className="sr-only">{t("tender.agency")}:</span>
            <span className="min-w-0">{tender.agency[locale]}</span>
          </p>
        </div>
        <SaveTenderButton tenderId={tender.id} saved={saved} onToggle={onToggleSaved} />
      </div>

      <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
        {tender.description[locale]}
      </p>

      <dl className="mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3">
        <MetaItem
          icon={MapPin}
          label={t("tender.region")}
          value={t(`regions.${tender.region}`)}
        />
        <MetaItem
          icon={CalendarClock}
          label={t("tender.deadline")}
          value={formatDate(tender.deadline, locale)}
        />
        <MetaItem
          icon={Banknote}
          label={t("tender.value")}
          value={formatCurrency(tender.estimatedValue, tender.currency, locale)}
        />
      </dl>
    </article>
  );
}
