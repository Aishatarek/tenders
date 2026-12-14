"use client";

import { useLocale } from "@/features/locale";
import type { TenderStatus } from "@/features/tenders/types";

const STATUS_COLOR: Record<TenderStatus, string> = {
  open: "text-status-open",
  closing_soon: "text-status-soon",
  closed: "text-status-closed",
  awarded: "text-status-awarded",
};

/** Status as plain coloured text. The word carries the meaning; colour only reinforces it. */
export function TenderStatusBadge({ status }: { status: TenderStatus }) {
  const { t } = useLocale();
  return <span className={`font-semibold ${STATUS_COLOR[status]}`}>{t(`statuses.${status}`)}</span>;
}
