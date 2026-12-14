"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { TenderListSkeleton } from "@/features/tenders/components/tender-list-skeleton";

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
