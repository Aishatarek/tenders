import type { Metadata } from "next";
import { Suspense } from "react";
import { ExplorerSkeleton } from "@/features/tenders/views/explorer/explorer-skeletons";
import { TenderExplorer } from "@/features/tenders/views/explorer/tender-explorer";
import { TendersSeed } from "@/features/tenders/components/tenders-seed";
import { getTenders } from "@/features/tenders/services/server";

export const metadata: Metadata = {
  title: "مستكشف المناقصات | Tender Explorer",
  description:
    "ابحث في المناقصات الحكومية وصفّها حسب التصنيف والحالة والمنطقة — Search and filter public tenders by category, status and region.",
};

export default function TendersPage({ searchParams }: PageProps<"/tenders">) {
  return (
    <Suspense fallback={<ExplorerSkeleton />}>
      <ServerRenderedExplorer searchParams={searchParams} />
    </Suspense>
  );
}

/** Awaiting `searchParams` makes this request-time, so every filtered URL is rendered on the server with its tenders. */
async function ServerRenderedExplorer({ searchParams }: { searchParams: PageProps<"/tenders">["searchParams"] }) {
  await searchParams;
  const tenders = await getTenders();
  return (
    <TendersSeed tenders={tenders}>
      <TenderExplorer />
    </TendersSeed>
  );
}
