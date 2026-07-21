import { NextResponse } from "next/server";
import { z } from "zod";
import {
  findFarmByIdForOwner,
  updateFarmMeta,
} from "@/lib/db/farms";
import {
  farmNotFoundResponse,
  farmServerError,
  requireFarmAuthUser,
} from "@/lib/farms/api-utils";
import { serializeFarm } from "@/lib/farms/serialize";

const updateFarmSchema = z.object({
  name: z.string().min(2),
  location: z.string().min(1),
  landSize: z.number().positive(),
  landUnit: z.enum(["bigha", "acre", "hectare"]),
  soilType: z.enum(["clay", "loam", "sandy", "silt"]),
});

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireFarmAuthUser();
  if ("error" in auth) return auth.error;

  const { id } = await context.params;

  try {
    const farm = await findFarmByIdForOwner(id, auth.userId);
    if (!farm) return farmNotFoundResponse();
    return NextResponse.json({ farm: serializeFarm(farm) });
  } catch {
    return farmServerError();
  }
}

export async function PATCH(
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

  const parsed = updateFarmSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  try {
    const farm = await updateFarmMeta(id, auth.userId, parsed.data);
    return NextResponse.json({ farm: serializeFarm(farm) });
  } catch (error) {
    if (error instanceof Error && error.message === "farm_not_found") {
      return farmNotFoundResponse();
    }
    return farmServerError();
  }
}
