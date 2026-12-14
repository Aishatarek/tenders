"use client";

import { useLocale } from "@/contexts/locale-context";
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
    <ul aria-label={t("results.listLabel")} className="space-y-3">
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
