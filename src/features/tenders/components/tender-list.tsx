"use client";

import { useLocale } from "@/features/locale";
import type { Tender } from "@/features/tenders/types";
import { TenderCard } from "./tender-card";

interface TenderListProps {
  tenders: readonly Tender[];
  savedIds: ReadonlySet<string>;
  onToggleSaved: (tenderId: string) => void;
}

export function TenderList({ tenders, savedIds, onToggleSaved }: TenderListProps) {
  const { t } = useLocale();

  return (
    <ul aria-label={t("results.listLabel")} className="divide-y divide-rule">
      {tenders.map((tender) => (
        <li key={tender.id}>
          <TenderCard
            tender={tender}
            saved={savedIds.has(tender.id)}
            onToggleSaved={onToggleSaved}
          />
        </li>
      ))}
    </ul>
  );
}
