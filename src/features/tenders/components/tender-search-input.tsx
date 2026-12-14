"use client";

import { Search, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useLocale } from "@/contexts/locale-context";

const DEBOUNCE_MS = 300;

interface TenderSearchInputProps {
  /** The committed search term, as it appears in the URL. */
  value: string;
  onCommit: (value: string) => void;
}

/**
 * Keeps typing instant by holding a local draft and committing to the URL
 * after a short pause (or on Enter / clear). Outside changes to `value`
 * (reset button, browser back/forward) replace the draft unless the user
 * is mid-keystroke.
 */
export function TenderSearchInput({ value, onCommit }: TenderSearchInputProps) {
  const { t } = useLocale();
  const id = useId();
  const [draft, setDraft] = useState(value);
  const [seenValue, setSeenValue] = useState(value);
  const [isTyping, setIsTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  if (value !== seenValue) {
    setSeenValue(value);
    if (!isTyping && value !== draft.trim()) setDraft(value);
  }

  useEffect(() => () => clearTimeout(timer.current), []);

  function commit(next: string) {
    clearTimeout(timer.current);
    setIsTyping(false);
    onCommit(next.trim());
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const next = event.target.value;
    setDraft(next);
    setIsTyping(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => commit(next), DEBOUNCE_MS);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    commit(draft);
  }

  function handleClear() {
    setDraft("");
    commit("");
  }

  return (
    <form role="search" onSubmit={handleSubmit}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
        {t("filters.search.label")}
      </label>
      <div className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2 text-slate-400"
        />
        <input
          id={id}
          type="text"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          value={draft}
          onChange={handleChange}
          placeholder={t("filters.search.placeholder")}
          className="block min-h-12 w-full rounded-lg border border-slate-300 bg-white ps-10 pe-12 text-base text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 hover:border-slate-400"
        />
        {draft ? (
          <button
            type="button"
            onClick={handleClear}
            aria-label={t("filters.search.clear")}
            className="absolute end-1 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        ) : null}
      </div>
    </form>
  );
}
