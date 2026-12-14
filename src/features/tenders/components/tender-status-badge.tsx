"use client";

import { useLocale } from "@/contexts/locale-context";
import type { TenderStatus } from "@/features/tenders/types";

const STATUS_STYLES: Record<TenderStatus, string> = {
  open: "bg-emerald-50 text-emerald-800 ring-emerald-600/25",
  closing_soon: "bg-amber-50 text-amber-900 ring-amber-600/30",
  closed: "bg-slate-100 text-slate-700 ring-slate-500/25",
  awarded: "bg-indigo-50 text-indigo-800 ring-indigo-600/25",
};

export function TenderStatusBadge({ status }: { status: TenderStatus }) {
  const { t } = useLocale();
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${STATUS_STYLES[status]}`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {t(`statuses.${status}`)}
    </span>
  );
}
