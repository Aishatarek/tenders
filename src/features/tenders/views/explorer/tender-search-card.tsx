"use client";

import { useLocale } from "@/features/locale";
import { TenderSearchInput } from "./tender-search-input";

interface TenderSearchCardProps {
  search: string;
  onSearch: (value: string) => void;
}

export function TenderSearchCard({ search, onSearch }: TenderSearchCardProps) {
  const { t } = useLocale();

  return (
    <section aria-labelledby="search-title" className="h-full rounded-2xl bg-white p-5 shadow-card">
      <h2 id="search-title" className="text-lg font-bold">
        {t("filters.search.title")}
      </h2>
      <p className="mt-0.5 mb-4 text-sm text-muted">{t("filters.search.label")}</p>
      <TenderSearchInput value={search} onCommit={onSearch} />
    </section>
  );
}
