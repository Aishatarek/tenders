"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { useLocale } from "@/features/locale";

export function TenderCardSkeleton() {
  return (
    <div className="py-7">
      <Skeleton className="h-3 w-40" />
      <Skeleton className="mt-3 h-7 w-3/4" />
      <Skeleton className="mt-2 h-4 w-1/3" />
      <Skeleton className="mt-4 h-4 w-full" />
      <Skeleton className="mt-2 h-4 w-5/6" />
    </div>
  );
}

export function TenderListSkeleton({ count = 4 }: { count?: number }) {
  const { t } = useLocale();
  return (
    <div role="status" aria-live="polite" className="divide-y divide-rule">
      <span className="sr-only">{t("states.loading")}</span>
      {Array.from({ length: count }, (_, index) => (
        <TenderCardSkeleton key={index} />
      ))}
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div aria-hidden="true" className="border-t-2 border-ink pt-4">
      <Skeleton className="h-6 w-2/3" />
      <div className="mt-6 space-y-3">
        {Array.from({ length: 6 }, (_, index) => (
          <Skeleton key={index} className="h-4" />
        ))}
      </div>
    </div>
  );
}

/** Suspense fallback for the whole explorer (shown while URL params resolve). */
export function ExplorerSkeleton() {
  return (
    <div>
      <div className="border-t-2 border-ink pt-5">
        <Skeleton className="h-12 w-96 max-w-full" />
        <Skeleton className="mt-4 h-4 w-80 max-w-full" />
      </div>
      <Skeleton className="mt-8 h-44 w-full" />
      <div className="mt-10 grid items-start gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <TenderListSkeleton />
        <ChartSkeleton />
      </div>
    </div>
  );
}
