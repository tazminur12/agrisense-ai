import { NextResponse } from "next/server";
import { z } from "zod";
import { deleteJournalEntry, updateJournalEntry } from "@/lib/db/farms";
import {
  farmNotFoundResponse,
  farmServerError,
  requireFarmAuthUser,
} from "@/lib/farms/api-utils";
import { serializeFarm } from "@/lib/farms/serialize";

const journalUpdateSchema = z.object({
  caption: z.string(),
  cropStage: z.enum(["seedling", "growth", "flowering", "harvest"]),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string; entryId: string }> }
) {
  const auth = await requireFarmAuthUser();
  if ("error" in auth) return auth.error;

  const { id, entryId } = await context.params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const parsed = journalUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  try {
    const farm = await updateJournalEntry(id, auth.userId, entryId, parsed.data);
    if (!farm) return farmNotFoundResponse();
    return NextResponse.json({ farm: serializeFarm(farm) });
  } catch (error) {
    if (error instanceof Error && error.message === "farm_not_found") {
      return farmNotFoundResponse();
    }
    return farmServerError();
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string; entryId: string }> }
) {
  const auth = await requireFarmAuthUser();
  if ("error" in auth) return auth.error;

  const { id, entryId } = await context.params;

  try {
    const farm = await deleteJournalEntry(id, auth.userId, entryId);
    if (!farm) return farmNotFoundResponse();
    return NextResponse.json({ farm: serializeFarm(farm) });
  } catch (error) {
    if (error instanceof Error && error.message === "farm_not_found") {
      return farmNotFoundResponse();
    }
    return farmServerError();
  }
}
