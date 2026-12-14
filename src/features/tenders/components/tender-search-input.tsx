"use client";

import { Search, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/features/locale";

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
    <form role="search" onSubmit={handleSubmit} className="flex gap-2">
      <label htmlFor={id} className="sr-only">
        {t("filters.search.label")}
      </label>
      <div className="relative min-w-0 flex-1">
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
          value={draft}
          onChange={handleChange}
          placeholder={t("filters.search.placeholder")}
          className="block min-h-12 w-full rounded-xl border border-line bg-white ps-11 pe-11 text-base text-ink shadow-sm transition-colors placeholder:text-muted/70 hover:border-brand/50"
        />
        {draft ? (
          <button
            type="button"
            onClick={handleClear}
            aria-label={t("filters.search.clear")}
            className="absolute end-0.5 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center text-muted hover:text-brand"
          >
            <X aria-hidden="true" className="size-4" strokeWidth={1.75} />
          </button>
        ) : null}
      </div>
      <Button type="submit" variant="primary" className="min-h-12 shrink-0 px-6">
        {t("filters.search.submit")}
      </Button>
    </form>
  );
}
