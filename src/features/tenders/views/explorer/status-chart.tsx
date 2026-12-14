"use client";

import type { ChartConfiguration } from "chart.js";
import { useMemo } from "react";
import { useLocale } from "@/features/locale";
import type { TenderStatus } from "@/features/tenders/types";
import type { StatusCount } from "@/features/tenders/utils/pipeline";
import { formatNumber } from "@/lib/format";
import { ChartCanvas } from "./charts/chart-canvas";

const STATUS_COLOR: Record<TenderStatus, string> = {
  open: "#10b981",
  closing_soon: "#f59e0b",
  closed: "#94a3b8",
  awarded: "#0ea5e9",
};

/** Bar chart of tenders per status, over everything matching the filters. */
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
            backgroundColor: counts.map((item) => STATUS_COLOR[item.status]),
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
          // The canvas always draws left-to-right, so mirror it for Arabic:
          // first status on the right, value axis on the right.
          x: { reverse: rtl, grid: { display: false } },
          y: {
            position: rtl ? "right" : "left",
            beginAtZero: true,
            ticks: {
              precision: 0,
              callback: (value) => formatNumber(Number(value), locale),
            },
          },
        },
      },
    }),
    [counts, locale, rtl, t],
  );

  return (
    <section aria-labelledby="status-chart-title" className="h-full rounded-2xl bg-white p-5 shadow-card">
      <h2 id="status-chart-title" className="text-lg font-bold">
        {t("chart.statusTitle")}
      </h2>
      <p className="mt-0.5 text-sm text-muted">{t("chart.statusSubtitle")}</p>

      {total === 0 ? (
        <p className="mt-8 text-center text-sm text-muted">{t("chart.empty")}</p>
      ) : (
        <>
          <div dir="ltr" className="mt-4 h-48">
            <ChartCanvas config={config} className="h-full" />
          </div>
          {/* The canvas is decorative; this carries the same numbers. */}
          <ul className="sr-only">
            {counts.map((item) => (
              <li key={item.status}>
                {t(`statuses.${item.status}`)}: {formatNumber(item.count, locale)}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
