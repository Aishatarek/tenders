import type { Metadata } from "next";
import { Suspense } from "react";
import { ExplorerSkeleton } from "@/features/tenders/components/explorer-skeletons";
import { TenderExplorer } from "@/features/tenders/components/tender-explorer";

export const metadata: Metadata = {
  title: "مستكشف المناقصات | Tender Explorer",
};

export default function TendersPage() {
  // `useSearchParams` (inside the explorer) requires a Suspense boundary.
  return (
    <Suspense fallback={<ExplorerSkeleton />}>
      <TenderExplorer />
    </Suspense>
  );
}
