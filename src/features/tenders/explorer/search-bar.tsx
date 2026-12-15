"use client";

import { Search, X } from "lucide-react";
import { useId, type FormEvent } from "react";
import { useLocale } from "@/features/locale";
import { MAX_SEARCH_LENGTH } from "@/features/tenders/utils/query-params";
import { useDebouncedSearch } from "@/hooks/use-debounced-search";

interface SearchBarProps {
  search: string;
  onSearch: (value: string) => void;
}

export function SearchBar({ search, onSearch }: SearchBarProps) {
  const { t } = useLocale();
  const id = useId();
  const { draft, onChange, submit, clear } = useDebouncedSearch({ value: search, onCommit: onSearch });

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    submit();
  }

  return (
    <form role="search" onSubmit={handleSubmit}>
      <label htmlFor={id} className="sr-only">
        {t("filters.search.label")}
      </label>
      <div className="relative">
        <Search
          aria-hidden="true"
          strokeWidth={1.75}
          className="pointer-events-none absolute start-3.5 top-1/2 size-5 -translate-y-1/2 text-muted"
        />
        <input
          id={id}
          type="text"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          maxLength={MAX_SEARCH_LENGTH}
          value={draft}
          onChange={onChange}
          placeholder={t("filters.search.placeholder")}
          className="block min-h-12 w-full rounded-lg border border-line bg-white ps-11 pe-11 text-base text-ink shadow-sm transition-colors placeholder:text-muted/70 hover:border-brand/50"
        />
        {draft ? (
          <button
            type="button"
            onClick={clear}
            aria-label={t("filters.search.clear")}
            className="absolute end-0.5 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center text-muted hover:text-brand"
          >
            <X aria-hidden="true" className="size-4" strokeWidth={1.75} />
          </button>
        ) : null}
      </div>
    </form>
  );
}
