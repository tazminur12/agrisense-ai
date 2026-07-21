import { NextResponse } from "next/server";
import { z } from "zod";
import { addHarvestRecord } from "@/lib/db/farms";
import {
  farmNotFoundResponse,
  farmServerError,
  requireFarmAuthUser,
} from "@/lib/farms/api-utils";
import { serializeFarm } from "@/lib/farms/serialize";

const harvestSchema = z.object({
  cropBn: z.string().min(1),
  cropEn: z.string().min(1),
  date: z.string().min(1),
  quantity: z.number().positive(),
  unit: z.enum(["kg", "mon", "ton"]),
  qualityGrade: z.string().min(1),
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

  const parsed = harvestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  try {
    const farm = await addHarvestRecord(id, auth.userId, parsed.data);
    if (!farm) return farmNotFoundResponse();
    return NextResponse.json({ farm: serializeFarm(farm) }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "farm_not_found") {
      return farmNotFoundResponse();
    }
    return farmServerError();
  }
}
