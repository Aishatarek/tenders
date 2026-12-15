import type { Metadata } from "next";
import { Suspense } from "react";
import { ExplorerSkeleton, TenderExplorer, TendersSeed } from "@/features/tenders";
import { getTenders } from "@/features/tenders/server";
import { getTranslator } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getTranslator();
  return {
    title: { absolute: t("meta.title") },
    description: t("meta.description"),
    alternates: { canonical: "/tenders" },
  };
}

export default async function TendersPage({ searchParams }: PageProps<"/[locale]/tenders">) {
  const { t } = await getTranslator();
  return (
    <div className="space-y-6">
      <h1 className="sr-only">{t("page.title")}</h1>
      <Suspense fallback={<ExplorerSkeleton />}>
        <ServerRenderedExplorer searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function ServerRenderedExplorer({
  searchParams,
}: {
  searchParams: PageProps<"/[locale]/tenders">["searchParams"];
}) {
  await searchParams;
  const tenders = await getTenders();
  return (
    <TendersSeed tenders={tenders}>
      <TenderExplorer />
    </TendersSeed>
  );
}
