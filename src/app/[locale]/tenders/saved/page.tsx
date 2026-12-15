import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { SavedTendersView, TenderListSkeleton } from "@/features/tenders";
import { getTranslator } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getTranslator();
  return {
    title: t("savedPage.title"),
    robots: { index: false, follow: true },
  };
}

export default async function SavedTendersPage() {
  const { t } = await getTranslator();
  return (
    <div className="space-y-6">
      <PageHeader title={t("savedPage.title")} subtitle={t("savedPage.subtitle")} />
      <Suspense fallback={<TenderListSkeleton />}>
        <SavedTendersView />
      </Suspense>
    </div>
  );
}
