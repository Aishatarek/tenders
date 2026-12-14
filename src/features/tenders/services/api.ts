import { baseApi } from "@/store/base-api";
import type { Tender, TendersResponse } from "@/features/tenders/types";

/** Tenders endpoints, injected into the shared `baseApi`. */
export const tendersApi = baseApi.injectEndpoints({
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
