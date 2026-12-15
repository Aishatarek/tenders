"use client";

import { useLocale } from "@/features/locale";
import type { TenderStatus } from "@/features/tenders/types";
import { STATUS_THEME } from "./theme";

export function TenderStatusBadge({ status }: { status: TenderStatus }) {
  const { t } = useLocale();
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${STATUS_THEME[status].badge}`}
    >
      {t(`statuses.${status}`)}
    </span>
  );
}
