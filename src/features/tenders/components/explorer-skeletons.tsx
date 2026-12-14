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

export function StatsSkeleton() {
  return (
    <div aria-hidden="true" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {Array.from({ length: 4 }, (_, index) => (
        <Skeleton key={index} className="h-20 rounded-2xl" />
      ))}
    </div>
  );
}

export function ChartSkeleton() {
  return <Skeleton aria-hidden="true" className="h-64 rounded-2xl" />;
}

/** Suspense fallback for the whole explorer (shown while URL params resolve). */
export function ExplorerSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-56 rounded-3xl" />
      <StatsSkeleton />
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartSkeleton />
        <ChartSkeleton />
      </div>
      <TenderListSkeleton />
    </div>
  );
}
