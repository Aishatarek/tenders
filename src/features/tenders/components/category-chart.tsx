"use client";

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
import { useLocale } from "@/features/locale";
import { formatNumber, formatPercent } from "@/lib/format";
import type { TenderCategory } from "@/features/tenders/types";
import type { CategoryCount } from "@/features/tenders/utils/pipeline";

interface ChartDatum {
  category: TenderCategory;
  name: string;
  count: number;
}

const ROW_HEIGHT = 40;
const BAR_COLOR = "var(--color-ink)";
const LABEL_COLOR = "var(--color-ink)";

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
      className="rounded-sm border border-ink bg-paper px-3 py-2 text-sm shadow-xl"
    >
      <p className="font-display text-base font-semibold">{datum.name}</p>
      <p className="mt-0.5">
        {t("chart.tooltipCount")}: <span className="font-semibold">{formatNumber(datum.count, locale)}</span>
      </p>
      <p className="text-xs text-muted">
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
    <section aria-labelledby="category-chart-heading" className="border-t-2 border-ink pt-4">
      <h2 id="category-chart-heading" className="text-xl font-semibold leading-snug">
        {t("chart.title")}
      </h2>
      <p className="mt-1 text-xs leading-5 text-muted">{t("chart.subtitle")}</p>

      {total === 0 ? (
        <p className="mt-4 border-t border-rule py-6 text-sm text-muted">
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
                  cursor={{ fill: "var(--color-paper-deep)" }}
                  content={(props) => <CategoryTooltip {...props} total={total} />}
                />
                <Bar
                  dataKey="count"
                  fill={BAR_COLOR}
                  barSize={9}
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
