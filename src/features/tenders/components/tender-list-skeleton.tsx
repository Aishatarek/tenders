"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { useLocale } from "@/features/locale";

export function TenderCardSkeleton() {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-card">
      <Skeleton className="h-6 w-20 rounded-full" />
      <Skeleton className="mt-3 h-24" />
      <Skeleton className="mt-4 h-5 w-5/6" />
      <Skeleton className="mt-2 h-4 w-2/3" />
      <Skeleton className="mt-6 h-11 rounded-full" />
    </div>
  );
}

export function TenderListSkeleton({ count = 6 }: { count?: number }) {
  const { t } = useLocale();
  return (
    <div role="status" aria-live="polite" className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      <span className="sr-only">{t("states.loading")}</span>
      {Array.from({ length: count }, (_, index) => (
        <TenderCardSkeleton key={index} />
      ))}
    </div>
  );
}
