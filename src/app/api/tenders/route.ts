import { connection, NextResponse } from "next/server";
import { readTenders } from "@/features/tenders/server/read-tenders";
import type {
  ApiErrorResponse,
  TendersResponse,
} from "@/features/tenders/types/tender";

export async function GET() {
  // Opt out of build-time prerendering so the file is read per request.
  await connection();

  try {
    const tenders = await readTenders();
    return NextResponse.json<TendersResponse>({
      data: tenders,
      meta: { total: tenders.length },
    });
  } catch (error) {
    console.error("[GET /api/tenders] failed to load tenders", error);
    return NextResponse.json<ApiErrorResponse>(
      {
        error: {
          code: "TENDERS_UNAVAILABLE",
          message: "Unable to load tenders.",
        },
      },
      { status: 500 },
    );
  }
}
