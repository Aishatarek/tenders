"use client";

import { Cell, Pie, PieChart } from "recharts";
import { useLocale } from "@/features/locale";
import type { CategoryCount } from "@/features/tenders/utils/pipeline";
import { formatNumber, formatPercent } from "@/lib/format";
import { CATEGORY_THEME } from "@/features/tenders/components/category-theme";

const SIZE = 176;

/**
 * Donut of tenders per category, over everything matching the filters. The
 * legend carries every number, so the (decorative) svg is hidden from
 * assistive tech.
 */
export function CategoryChart({ counts }: { counts: readonly CategoryCount[] }) {
  const { t, locale } = useLocale();
  const total = counts.reduce((sum, item) => sum + item.count, 0);

  return (
    <section aria-labelledby="chart-title" className="h-full rounded-2xl bg-white p-5 shadow-card">
      <h2 id="chart-title" className="text-lg font-bold">
        {t("chart.title")}
      </h2>
      <p className="mt-0.5 text-sm text-muted">{t("chart.subtitle")}</p>

      {total === 0 ? (
        <p className="mt-8 text-center text-sm text-muted">{t("chart.empty")}</p>
      ) : (
        <div className="mt-4 flex flex-col items-center gap-5 sm:flex-row sm:justify-center">
          {/* The recharts svg is laid out left-to-right in both languages. */}
          <div dir="ltr" aria-hidden="true" className="relative shrink-0" style={{ width: SIZE, height: SIZE }}>
            <PieChart width={SIZE} height={SIZE}>
              <Pie
                data={counts.map((item) => ({ ...item }))}
                dataKey="count"
                nameKey="category"
                innerRadius={54}
                outerRadius={82}
                paddingAngle={2}
                stroke="none"
                isAnimationActive={false}
              >
                {counts.map((item) => (
                  <Cell key={item.category} fill={CATEGORY_THEME[item.category].color} />
                ))}
              </Pie>
            </PieChart>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold tabular-nums">{formatNumber(total, locale)}</span>
              <span className="text-xs text-muted">{t("chart.total")}</span>
            </div>
          </div>

          <ul className="w-full min-w-0 space-y-2 text-sm">
            {counts.map((item) => (
              <li
                key={item.category}
                className={`flex items-center gap-2 ${item.count === 0 ? "text-muted" : ""}`}
              >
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
      )}
    </section>
  );
}
