import type { Metadata } from "next";
import { Suspense } from "react";
import { ExplorerSkeleton, TenderExplorer } from "@/features/tenders";
import { getTranslator } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getTranslator();
  return {
    title: { absolute: t("meta.title") },
    description: t("meta.description"),
    alternates: { canonical: "/tenders" },
  };
}

export default async function TendersPage() {
  const { t } = await getTranslator();
  return (
    <div className="space-y-6">
      <h1 className="sr-only">{t("page.title")}</h1>
      <Suspense fallback={<ExplorerSkeleton />}>
        <TenderExplorer />
      </Suspense>
    </div>
  );
}
