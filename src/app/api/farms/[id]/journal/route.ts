import { NextResponse } from "next/server";
import { z } from "zod";
import { addJournalEntry } from "@/lib/db/farms";
import {
  farmNotFoundResponse,
  farmServerError,
  requireFarmAuthUser,
} from "@/lib/farms/api-utils";
import { serializeFarm } from "@/lib/farms/serialize";

const journalSchema = z.object({
  imageUrl: z.string().url(),
  caption: z.string().default(""),
  cropStage: z.enum(["seedling", "growth", "flowering", "harvest"]),
  date: z.string().min(1),
  linkedDiseaseReportId: z.string().uuid().optional(),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireFarmAuthUser();
  if ("error" in auth) return auth.error;

  const { id } = await context.params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const parsed = journalSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  try {
    const farm = await addJournalEntry(id, auth.userId, parsed.data);
    if (!farm) return farmNotFoundResponse();
    return NextResponse.json({ farm: serializeFarm(farm) }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "farm_not_found") {
      return farmNotFoundResponse();
    }
    return farmServerError();
  }
}
