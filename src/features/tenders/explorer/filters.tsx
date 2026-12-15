"use client";

import { ArrowUpDown, CircleCheck, LayoutGrid, MapPin, RotateCcw } from "lucide-react";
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
import { SearchBar } from "./search-bar";

interface FiltersProps {
  query: TenderQuery;
  onChange: (patch: Partial<TenderQuery>, mode?: "push" | "replace") => void;
  onReset: () => void;
}

export function Filters({ query, onChange, onReset }: FiltersProps) {
  const { t } = useLocale();

  return (
    <section aria-labelledby="filters-title" className="rounded-xl bg-white p-5 shadow-card">
      <h2 id="filters-title" className="text-lg font-bold">
        {t("filters.title")}
      </h2>

      <div className="mt-4">
        <SearchBar search={query.search} onSearch={(search) => onChange({ search }, "replace")} />
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SelectField
          icon={LayoutGrid}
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
          icon={CircleCheck}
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
          icon={MapPin}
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
          icon={ArrowUpDown}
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

      <Button className="mt-5 w-full sm:w-auto" onClick={onReset} disabled={!hasActiveFilters(query)}>
        <RotateCcw aria-hidden="true" className="size-4" strokeWidth={1.75} />
        {t("filters.reset")}
      </Button>
    </section>
  );
}
