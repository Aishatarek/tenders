import type { Metadata } from "next";
import { Suspense } from "react";
import { ExplorerSkeleton } from "@/features/tenders/components/explorer-skeletons";
import { SavedTendersView } from "@/features/tenders/components/saved-tenders-view";
import { TendersSeed } from "@/features/tenders/components/tenders-seed";
import { getTenders } from "@/features/tenders/services/server";

export const metadata: Metadata = {
  title: "المناقصات المحفوظة | Saved tenders",
  // Personal, per-browser list: nothing for search engines to index.
  robots: { index: false, follow: true },
};

export default function SavedTendersPage({ searchParams }: PageProps<"/tenders/saved">) {
  return (
    <Suspense fallback={<ExplorerSkeleton />}>
      <ServerRenderedSaved searchParams={searchParams} />
    </Suspense>
  );
}

async function ServerRenderedSaved({
  searchParams,
}: {
  searchParams: PageProps<"/tenders/saved">["searchParams"];
}) {
  await searchParams;
  const tenders = await getTenders();
  return (
    <TendersSeed tenders={tenders}>
      <SavedTendersView />
    </TendersSeed>
  );
}
