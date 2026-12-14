"use client";

import { Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SelectField } from "@/components/ui/select-field";
import { useLocale } from "@/features/locale";
import {
  TENDER_CATEGORIES,
  TENDER_REGIONS,
  TENDER_STATUSES,
} from "@/features/tenders/types";
import {
  SORT_ORDERS,
  hasActiveFilters,
  parseOption,
  type TenderQuery,
} from "@/features/tenders/utils/query-params";
import { TenderSearchInput } from "./tender-search-input";

interface TenderFiltersProps {
  query: TenderQuery;
  savedCount: number;
  onChange: (patch: Partial<TenderQuery>, mode?: "push" | "replace") => void;
  onReset: () => void;
}

export function TenderFilters({ query, savedCount, onChange, onReset }: TenderFiltersProps) {
  const { t } = useLocale();

  return (
    <section aria-label={t("filters.title")} className="mt-6 border-y border-rule py-4">
      <div className="flex flex-wrap items-end gap-x-4 gap-y-3">
        <div className="min-w-0 flex-1 basis-72">
          <TenderSearchInput
            value={query.search}
            onCommit={(search) => onChange({ search }, "replace")}
          />
        </div>
        <div className="flex items-center gap-x-3">
          <Button
            aria-pressed={query.savedOnly}
            onClick={() => onChange({ savedOnly: !query.savedOnly })}
            className={`min-h-12 ${query.savedOnly ? "bg-ink !text-paper" : ""}`}
          >
            <Bookmark
              aria-hidden="true"
              strokeWidth={1.75}
              className={`size-4 ${query.savedOnly ? "fill-current" : ""}`}
            />
            {t("filters.savedOnly", { count: savedCount })}
          </Button>
          {hasActiveFilters(query) ? (
            <Button variant="link" onClick={onReset}>
              {t("filters.reset")}
            </Button>
          ) : null}
        </div>
      </div>

      <div className="mt-4 grid gap-x-4 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
        <SelectField
          label={t("filters.category.label")}
          value={query.category ?? ""}
          onChange={(e) => onChange({ category: parseOption(TENDER_CATEGORIES, e.target.value) })}
        >
          <option value="">{t("filters.category.all")}</option>
          {TENDER_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {t(`categories.${category}`)}
            </option>
          ))}
        </SelectField>

        <SelectField
          label={t("filters.status.label")}
          value={query.status ?? ""}
          onChange={(e) => onChange({ status: parseOption(TENDER_STATUSES, e.target.value) })}
        >
          <option value="">{t("filters.status.all")}</option>
          {TENDER_STATUSES.map((status) => (
            <option key={status} value={status}>
              {t(`statuses.${status}`)}
            </option>
          ))}
        </SelectField>

        <SelectField
          label={t("filters.region.label")}
          value={query.region ?? ""}
          onChange={(e) => onChange({ region: parseOption(TENDER_REGIONS, e.target.value) })}
        >
          <option value="">{t("filters.region.all")}</option>
          {TENDER_REGIONS.map((region) => (
            <option key={region} value={region}>
              {t(`regions.${region}`)}
            </option>
          ))}
        </SelectField>

        <SelectField
          label={t("filters.sort.label")}
          value={query.sort}
          onChange={(e) => {
            const sort = parseOption(SORT_ORDERS, e.target.value);
            if (sort) onChange({ sort });
          }}
        >
          {SORT_ORDERS.map((order) => (
            <option key={order} value={order}>
              {t(`filters.sort.${order}`)}
            </option>
          ))}
        </SelectField>
      </div>
    </section>
  );
}
