"use client";

import { useLocale } from "@/features/locale";
import type { TenderStatus } from "@/features/tenders/types";

const STATUS_STYLE: Record<TenderStatus, string> = {
  open: "bg-emerald-50 text-emerald-800",
  closing_soon: "bg-amber-100 text-amber-900",
  closed: "bg-slate-100 text-slate-700",
  awarded: "bg-sky-100 text-sky-900",
};

/** Status pill. The word carries the meaning; colour only reinforces it. */
export function TenderStatusBadge({ status }: { status: TenderStatus }) {
  const { t } = useLocale();
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${STATUS_STYLE[status]}`}
    >
      {t(`statuses.${status}`)}
    </span>
  );
}
