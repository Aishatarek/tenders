import type { ApiErrorResponse, Tender, TendersResponse } from "../types/tender";

export const TENDERS_ENDPOINT = "/api/tenders";

export class TendersApiError extends Error {
  readonly status: number | null;

  constructor(message: string, status: number | null = null) {
    super(message);
    this.name = "TendersApiError";
    this.status = status;
  }
}

async function readErrorMessage(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as Partial<ApiErrorResponse>;
    return body.error?.message ?? response.statusText;
  } catch {
    return response.statusText;
  }
}

/** Client-side gateway to `GET /api/tenders`. */
export async function fetchTenders(signal?: AbortSignal): Promise<Tender[]> {
  const response = await fetch(TENDERS_ENDPOINT, {
    signal,
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new TendersApiError(await readErrorMessage(response), response.status);
  }

  const body = (await response.json()) as Partial<TendersResponse>;
  if (!Array.isArray(body.data)) {
    throw new TendersApiError("Malformed tenders response.", response.status);
  }
  return body.data;
}
