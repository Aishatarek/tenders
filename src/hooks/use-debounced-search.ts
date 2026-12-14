"use client";

import { useCallback, useEffect, useRef, useState, type ChangeEvent } from "react";

const DEFAULT_DELAY_MS = 300;

interface UseDebouncedSearchOptions {
  /** The committed term, as held by the owner (URL, store, ...). */
  value: string;
  onCommit: (value: string) => void;
  delay?: number;
}

/**
 * A search box that stays instant while typing: it keeps a local draft and
 * commits the trimmed term after `delay` ms of silence, or immediately on
 * `submit` / `clear`. Outside changes to `value` (reset button, back/forward)
 * replace the draft unless the user is mid-keystroke.
 */
export function useDebouncedSearch({
  value,
  onCommit,
  delay = DEFAULT_DELAY_MS,
}: UseDebouncedSearchOptions) {
  const [draft, setDraft] = useState(value);
  const [seenValue, setSeenValue] = useState(value);
  const [isTyping, setIsTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  if (value !== seenValue) {
    setSeenValue(value);
    if (!isTyping && value !== draft.trim()) setDraft(value);
  }

  useEffect(() => () => clearTimeout(timer.current), []);

  const commit = useCallback(
    (next: string) => {
      clearTimeout(timer.current);
      setIsTyping(false);
      onCommit(next.trim());
    },
    [onCommit],
  );

  const onChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const next = event.target.value;
      setDraft(next);
      setIsTyping(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => commit(next), delay);
    },
    [commit, delay],
  );

  const submit = useCallback(() => commit(draft), [commit, draft]);

  const clear = useCallback(() => {
    setDraft("");
    commit("");
  }, [commit]);

  return { draft, onChange, submit, clear };
}
