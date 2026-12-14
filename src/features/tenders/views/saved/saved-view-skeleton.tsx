"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { TenderListSkeleton } from "@/features/tenders/components/tender-list-skeleton";

/** Suspense fallback for the saved page. */
export function SavedViewSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-28 rounded-3xl" />
      <TenderListSkeleton />
    </div>
  );
}
