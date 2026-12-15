import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { SavedTendersView, TenderListSkeleton, TendersSeed } from "@/features/tenders";
import { getTenders } from "@/features/tenders/server";
import { getTranslator } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getTranslator();
  return {
    title: t("savedPage.title"),
    robots: { index: false, follow: true },
  };
}

export default async function SavedTendersPage({ searchParams }: PageProps<"/[locale]/tenders/saved">) {
  const { t } = await getTranslator();
  return (
    <div className="space-y-6">
      <PageHeader title={t("savedPage.title")} subtitle={t("savedPage.subtitle")} />
      <Suspense fallback={<TenderListSkeleton />}>
        <ServerRenderedSaved searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function ServerRenderedSaved({
  searchParams,
}: {
  searchParams: PageProps<"/[locale]/tenders/saved">["searchParams"];
}) {
  await searchParams;
  const tenders = await getTenders();
  return (
    <TendersSeed tenders={tenders}>
      <SavedTendersView />
    </TendersSeed>
  );
}
