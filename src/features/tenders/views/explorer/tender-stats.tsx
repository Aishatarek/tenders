"use client";

import { CircleCheck, Clock, FileText, MapPin, type LucideIcon } from "lucide-react";
import { useLocale } from "@/features/locale";
import type { TenderSummary } from "@/features/tenders/utils/pipeline";
import { formatNumber } from "@/lib/format";

const CARDS: {
  key: keyof TenderSummary;
  label: "stats.total" | "stats.open" | "stats.closingSoon" | "stats.regions";
  icon: LucideIcon;
  tone: string;
}[] = [
  { key: "total", label: "stats.total", icon: FileText, tone: "bg-indigo-100 text-indigo-700" },
  { key: "open", label: "stats.open", icon: CircleCheck, tone: "bg-emerald-100 text-emerald-700" },
  { key: "closingSoon", label: "stats.closingSoon", icon: Clock, tone: "bg-orange-100 text-orange-700" },
  { key: "regions", label: "stats.regions", icon: MapPin, tone: "bg-violet-100 text-violet-700" },
];

export function TenderStats({ summary }: { summary: TenderSummary }) {
  const { t, locale } = useLocale();

  return (
    <ul aria-label={t("stats.label")} className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {CARDS.map(({ key, label, icon: Icon, tone }) => (
        <li key={key} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-card">
          <span className={`flex size-12 shrink-0 items-center justify-center rounded-full ${tone}`}>
            <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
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
