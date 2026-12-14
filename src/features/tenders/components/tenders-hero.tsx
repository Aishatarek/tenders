"use client";

import { useLocale } from "@/features/locale";
import { HeroIllustration } from "./hero-illustration";
import { TenderSearchInput } from "./tender-search-input";

interface TendersHeroProps {
  search: string;
  onSearch: (value: string) => void;
}

export function TendersHero({ search, onSearch }: TendersHeroProps) {
  const { t } = useLocale();

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-soft via-white to-brand-soft px-5 py-7 shadow-card sm:px-8 sm:py-9">
      <div className="relative z-10 max-w-xl">
        <h1 className="text-3xl font-bold leading-snug tracking-tight text-brand-dark sm:text-4xl sm:leading-snug">
          {t("page.title")}
        </h1>
        <p className="mt-2 text-base leading-7 text-muted">{t("page.subtitle")}</p>
        <div className="mt-6">
          <TenderSearchInput value={search} onCommit={onSearch} />
        </div>
      </div>
      <HeroIllustration className="pointer-events-none absolute inset-y-4 end-6 hidden h-[calc(100%-2rem)] md:block" />
    </section>
  );
}
