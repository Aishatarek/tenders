"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchTenders } from "../services/tenders-api";

export const TENDERS_QUERY_KEY = ["tenders"] as const;

export function useTendersQuery() {
  return useQuery({
    queryKey: TENDERS_QUERY_KEY,
    queryFn: ({ signal }) => fetchTenders(signal),
    // The dataset is static, so there is no need to refetch on every focus.
    staleTime: 5 * 60 * 1000,
  });
}
