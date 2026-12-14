"use client";

import { ChartColumn } from "lucide-react";
import {
  Bar,
  BarChart,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
} from "recharts";
import { useLocale } from "@/contexts/locale-context";
import { formatNumber, formatPercent } from "@/lib/format";
import type { TenderCategory } from "@/features/tenders/types";
import type { CategoryCount } from "@/features/tenders/utils/pipeline";

interface ChartDatum {
  category: TenderCategory;
  name: string;
  count: number;
}

const ROW_HEIGHT = 44;
const BAR_COLOR = "var(--color-teal-600)";
const LABEL_COLOR = "var(--color-slate-700)";

interface CategoryTooltipProps extends Partial<TooltipContentProps> {
  total: number;
}

function CategoryTooltip({ active, payload, total }: CategoryTooltipProps) {
  const { t, locale, dir } = useLocale();
  const datum = payload?.[0]?.payload as ChartDatum | undefined;
  if (!active || !datum) return null;

  return (
    <div
      dir={dir}
      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-lg"
    >
      <p className="font-semibold text-slate-900">{datum.name}</p>
      <p className="mt-0.5 text-slate-700">
        {t("chart.tooltipCount")}: <span className="font-semibold">{formatNumber(datum.count, locale)}</span>
      </p>
      <p className="text-xs text-slate-500">
        {t("chart.tooltipShare", { share: formatPercent(total ? datum.count / total : 0, locale) })}
      </p>
    </div>
  );
}

/** Per-category tender counts for the *filtered* dataset (all pages). */
export function CategoryChart({ counts }: { counts: readonly CategoryCount[] }) {
  const { t, locale, dir } = useLocale();
  const isRtl = dir === "rtl";

  const data: ChartDatum[] = counts.map(({ category, count }) => ({
    category,
    count,
    name: t(`categories.${category}`),
  }));
  const total = data.reduce((sum, datum) => sum + datum.count, 0);

  return (
    <section
      aria-labelledby="category-chart-heading"
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="flex items-start gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
          <ChartColumn aria-hidden="true" className="size-5" />
        </span>
        <div className="min-w-0">
          <h2 id="category-chart-heading" className="text-base font-semibold text-slate-900">
            {t("chart.title")}
          </h2>
          <p className="text-xs leading-5 text-slate-500">{t("chart.subtitle")}</p>
        </div>
      </div>

      {total === 0 ? (
        <p className="mt-4 rounded-lg bg-slate-50 px-4 py-8 text-center text-sm text-slate-600">
          {t("chart.empty")}
        </p>
      ) : (
        <>
          {/* The SVG is not readable by assistive tech; this list is. */}
          <p className="sr-only">{t("chart.summary", { total })}</p>
          <ul className="sr-only">
            {data.map((datum) => (
              <li key={datum.category}>
                {datum.name}: {formatNumber(datum.count, locale)}
              </li>
            ))}
          </ul>

          {/* SVG text-anchor flips under dir=rtl, so the plot is laid out in physical
              (LTR) terms and mirrored explicitly via axis props. Arabic text still
              shapes and orders correctly. */}
          <div aria-hidden="true" dir="ltr" className="mt-4 min-w-0">
            <ResponsiveContainer width="100%" height={data.length * ROW_HEIGHT + 8}>
              <BarChart
                data={data}
                layout="vertical"
                margin={{ top: 4, right: 4, bottom: 4, left: 4 }}
                barCategoryGap={10}
              >
                {/* In RTL the value axis runs right-to-left and the labels sit on the right. */}
                <XAxis type="number" hide reversed={isRtl} domain={[0, "dataMax + 2"]} />
                <YAxis
                  type="category"
                  dataKey="name"
                  orientation={isRtl ? "right" : "left"}
                  width={112}
                  tickLine={false}
                  axisLine={false}
                  interval={0}
                  tick={{ fontSize: 12, fill: LABEL_COLOR }}
                />
                <Tooltip
                  cursor={{ fill: "var(--color-slate-100)" }}
                  content={(props) => <CategoryTooltip {...props} total={total} />}
                />
                <Bar
                  dataKey="count"
                  fill={BAR_COLOR}
                  radius={isRtl ? [4, 0, 0, 4] : [0, 4, 4, 0]}
                  isAnimationActive={false}
                >
                  <LabelList
                    dataKey="count"
                    position="right"
                    formatter={(value: unknown) => formatNumber(Number(value), locale)}
                    style={{ fontSize: 12, fontWeight: 600, fill: LABEL_COLOR }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </section>
  );
}
