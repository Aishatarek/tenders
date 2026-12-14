"use client";

import { useGetTendersQuery } from "@/features/tenders/services/api";

/**
 * Thin facade over the RTK Query hook so components depend on a small,
 * stable shape (`isPending` = no data yet, first load in flight).
 */
export function useTendersQuery() {
  const { data, isLoading, isError, isFetching, refetch } = useGetTendersQuery();
  return { data, isPending: isLoading, isError, isFetching, refetch };
}
