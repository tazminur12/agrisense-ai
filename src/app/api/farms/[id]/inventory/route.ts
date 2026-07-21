import { NextResponse } from "next/server";
import { z } from "zod";
import { addInventoryItem } from "@/lib/db/farms";
import {
  farmNotFoundResponse,
  farmServerError,
  requireFarmAuthUser,
} from "@/lib/farms/api-utils";
import { serializeFarm } from "@/lib/farms/serialize";

const inventorySchema = z.object({
  nameBn: z.string().min(1),
  nameEn: z.string().min(1),
  category: z.enum(["seed", "fertilizer", "tool", "pesticide"]),
  quantity: z.number().min(0),
  unitBn: z.string().min(1),
  unitEn: z.string().min(1),
  lowStockThreshold: z.number().min(0),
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

  const parsed = inventorySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  try {
    const farm = await addInventoryItem(id, auth.userId, parsed.data);
    if (!farm) return farmNotFoundResponse();
    return NextResponse.json({ farm: serializeFarm(farm) }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "farm_not_found") {
      return farmNotFoundResponse();
    }
    return farmServerError();
  }
}
