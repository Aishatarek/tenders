import type { Metadata } from "next";
import { Suspense } from "react";
import { ExplorerSkeleton } from "@/features/tenders/components/explorer-skeletons";
import { SavedTendersView } from "@/features/tenders/components/saved-tenders-view";

export const metadata: Metadata = {
  title: "المناقصات المحفوظة | Saved tenders",
};

export default function SavedTendersPage() {
  // `useSearchParams` (for the page number) requires a Suspense boundary.
  return (
    <Suspense fallback={<ExplorerSkeleton />}>
      <SavedTendersView />
    </Suspense>
  );
}
