"use client";

import { FileCheck2 } from "lucide-react";
import { useLocale } from "@/features/locale";

export function TendersHero() {
  const { t } = useLocale();

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-soft via-white to-brand-soft px-5 py-7 shadow-card sm:px-8 sm:py-9">
      <div className="relative z-10 max-w-xl">
        <h1 className="text-3xl font-bold leading-snug tracking-tight text-brand-dark sm:text-4xl sm:leading-snug">
          {t("page.title")}
        </h1>
        <p className="mt-2 text-base leading-7 text-muted">{t("page.subtitle")}</p>
      </div>
      <span
        aria-hidden="true"
        className="absolute end-8 top-1/2 hidden size-28 -translate-y-1/2 items-center justify-center rounded-full bg-white/70 text-brand md:flex"
      >
        <FileCheck2 className="size-14" strokeWidth={1.5} />
      </span>
    </section>
  );
}
