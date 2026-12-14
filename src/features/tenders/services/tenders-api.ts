import { retry, fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import type { Tender, TendersResponse } from "../types/tender";

/** Retry transient failures once before surfacing an error to the UI. */
const baseQuery = retry(
  fetchBaseQuery({
    baseUrl: "/api",
    headers: { Accept: "application/json" },
  }),
  { maxRetries: 1 },
);

/**
 * RTK Query client for the tenders API. This is the only place that talks
 * to `GET /api/tenders`; components consume it through `useTendersQuery`.
 */
export const tendersApi = createApi({
  reducerPath: "tendersApi",
  baseQuery,
  // The dataset is static: keep it cached for a while after the last subscriber leaves.
  keepUnusedDataFor: 300,
  refetchOnFocus: false,
  endpoints: (builder) => ({
    getTenders: builder.query<Tender[], void>({
      query: () => "/tenders",
      transformResponse: (response: TendersResponse): Tender[] => {
        if (!Array.isArray(response?.data)) {
          throw new Error("Malformed tenders response.");
        }
        return response.data;
      },
    }),
  }),
});

export const { useGetTendersQuery } = tendersApi;
