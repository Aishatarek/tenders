"use client";

import { useSavedTenders } from "@/features/saved-tenders";
import { tendersApi } from "@/features/tenders/data/api";
import { useAppSelector } from "@/store/hooks";

export function useSavedCount(): number {
  const { savedIds } = useSavedTenders();
  const tenders = useAppSelector((state) => tendersApi.endpoints.getTenders.select()(state).data);
  if (!tenders) return savedIds.size;
  return tenders.filter((tender) => savedIds.has(tender.id)).length;
}
