"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { useLocale } from "@/contexts/locale-context";

export function TenderCardSkeleton() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex gap-2">
        <Skeleton className="h-5 w-16" />
        <Skeleton className="h-5 w-20 rounded-full" />
      </div>
      <Skeleton className="mt-3 h-5 w-3/4" />
      <Skeleton className="mt-2 h-4 w-1/2" />
      <Skeleton className="mt-4 h-4 w-full" />
      <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3">
        <Skeleton className="h-9" />
        <Skeleton className="h-9" />
        <Skeleton className="h-9" />
      </div>
    </div>
  );
}

export function TenderListSkeleton({ count = 4 }: { count?: number }) {
  const { t } = useLocale();
  return (
    <div role="status" aria-live="polite" className="space-y-3">
      <span className="sr-only">{t("states.loading")}</span>
      {Array.from({ length: count }, (_, index) => (
        <TenderCardSkeleton key={index} />
      ))}
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
    >
      <Skeleton className="h-9 w-2/3" />
      <div className="mt-5 space-y-3">
        {Array.from({ length: 6 }, (_, index) => (
          <Skeleton key={index} className="h-6" />
        ))}
      </div>
    </div>
  );
}

/** Suspense fallback for the whole explorer (shown while URL params resolve). */
export function ExplorerSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-8 w-64 max-w-full" />
        <Skeleton className="h-4 w-96 max-w-full" />
      </div>
      <Skeleton className="h-48 w-full rounded-xl sm:h-44" />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <TenderListSkeleton />
        <ChartSkeleton />
      </div>
    </div>
  );
}
