"use client";

import type { ChartConfiguration } from "chart.js";
import dynamic from "next/dynamic";
import { useMemo, type ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { useLocale } from "@/features/locale";
import { CATEGORY_THEME, STATUS_THEME } from "@/features/tenders/components/theme";
import type { CategoryCount, StatusCount } from "@/features/tenders/utils/pipeline";
import { formatNumber, formatPercent } from "@/lib/format";

const ChartCanvas = dynamic(() => import("./chart-canvas").then((module) => module.ChartCanvas), {
  ssr: false,
  loading: () => <Skeleton className="size-full" />,
});

function ChartCard({ id, title, subtitle, empty, children }: {
  id: string;
  title: string;
  subtitle: string;
  empty: boolean;
  children: ReactNode;
}) {
  const { t } = useLocale();
  return (
    <section aria-labelledby={id} className="h-full min-w-0 rounded-xl bg-white p-5 shadow-card">
      <h2 id={id} className="text-lg font-bold">
        {title}
      </h2>
      <p className="mt-0.5 text-sm text-muted">{subtitle}</p>
      {empty ? <p className="mt-8 text-center text-sm text-muted">{t("chart.empty")}</p> : children}
    </section>
  );
}

export function CategoryChart({ counts }: { counts: readonly CategoryCount[] }) {
  const { t, locale } = useLocale();
  const total = counts.reduce((sum, item) => sum + item.count, 0);

  const config = useMemo<ChartConfiguration<"doughnut">>(
    () => ({
      type: "doughnut",
      data: {
        labels: counts.map((item) => t(`categories.${item.category}`)),
        datasets: [
          {
            data: counts.map((item) => item.count),
            backgroundColor: counts.map((item) => CATEGORY_THEME[item.category].color),
            borderWidth: 0,
            spacing: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        cutout: "68%",
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (item) =>
                `${item.label}: ${formatNumber(item.parsed, locale)} (${formatPercent(item.parsed / total, locale)})`,
            },
          },
        },
      },
    }),
    [counts, locale, t, total],
  );

  return (
    <ChartCard id="category-chart-title" title={t("chart.title")} subtitle={t("chart.subtitle")} empty={total === 0}>
      <div className="mt-4 flex flex-col items-center gap-5 sm:flex-row sm:justify-center">
        <div dir="ltr" className="relative size-44 shrink-0">
          <ChartCanvas config={config} className="size-full" />
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold tabular-nums">{formatNumber(total, locale)}</span>
            <span className="text-xs text-muted">{t("chart.total")}</span>
          </div>
        </div>

        <ul className="w-full min-w-0 space-y-2 text-sm">
          {counts.map((item) => (
            <li key={item.category} className={`flex items-center gap-2 ${item.count === 0 ? "text-muted" : ""}`}>
              <span
                aria-hidden="true"
                className="size-3 shrink-0 rounded-full"
                style={{
                  backgroundColor: CATEGORY_THEME[item.category].color,
                  opacity: item.count === 0 ? 0.35 : 1,
                }}
              />
              <span className="min-w-0 flex-1 truncate">{t(`categories.${item.category}`)}</span>
              <span className="tabular-nums text-muted">{formatNumber(item.count, locale)}</span>
              <span className="w-10 text-end font-semibold tabular-nums">
                {formatPercent(item.count / total, locale)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </ChartCard>
  );
}

export function StatusChart({ counts }: { counts: readonly StatusCount[] }) {
  const { t, locale, dir } = useLocale();
  const total = counts.reduce((sum, item) => sum + item.count, 0);
  const rtl = dir === "rtl";

  const config = useMemo<ChartConfiguration<"bar">>(
    () => ({
      type: "bar",
      data: {
        labels: counts.map((item) => t(`statuses.${item.status}`)),
        datasets: [
          {
            data: counts.map((item) => item.count),
            backgroundColor: counts.map((item) => STATUS_THEME[item.status].color),
            borderRadius: 8,
            maxBarThickness: 48,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: { label: (item) => t("chart.tooltipCount", { count: formatNumber(item.parsed.y, locale) }) },
          },
        },
        scales: {
          x: { reverse: rtl, grid: { display: false } },
          y: {
            position: rtl ? "right" : "left",
            beginAtZero: true,
            ticks: { precision: 0, callback: (value) => formatNumber(Number(value), locale) },
          },
        },
      },
    }),
    [counts, locale, rtl, t],
  );

  return (
    <ChartCard id="status-chart-title" title={t("chart.statusTitle")} subtitle={t("chart.statusSubtitle")} empty={total === 0}>
      <div dir="ltr" className="mt-4 h-48">
        <ChartCanvas config={config} className="h-full" />
      </div>
      <ul className="sr-only">
        {counts.map((item) => (
          <li key={item.status}>
            {t(`statuses.${item.status}`)}: {formatNumber(item.count, locale)}
          </li>
        ))}
      </ul>
    </ChartCard>
  );
}
