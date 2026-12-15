"use client";

import { CircleCheck, Clock, FileText, MapPin, type LucideIcon } from "lucide-react";
import { useLocale } from "@/features/locale";
import type { TenderSummary } from "@/features/tenders/utils/pipeline";
import { formatNumber } from "@/lib/format";

const CARDS: {
  key: keyof TenderSummary;
  label: "stats.total" | "stats.open" | "stats.closingSoon" | "stats.regions";
  icon: LucideIcon;
}[] = [
  { key: "total", label: "stats.total", icon: FileText },
  { key: "open", label: "stats.open", icon: CircleCheck },
  { key: "closingSoon", label: "stats.closingSoon", icon: Clock },
  { key: "regions", label: "stats.regions", icon: MapPin },
];

export function Stats({ summary }: { summary: TenderSummary }) {
  const { t, locale } = useLocale();

  return (
    <ul aria-label={t("stats.label")} className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {CARDS.map(({ key, label, icon: Icon }) => (
        <li key={key} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-card">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
            <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <p className="text-sm text-muted">{t(label)}</p>
            <p className="text-2xl font-bold tabular-nums">{formatNumber(summary[key], locale)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
