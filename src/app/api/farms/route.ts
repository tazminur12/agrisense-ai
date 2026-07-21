import { NextResponse } from "next/server";
import { z } from "zod";
import { findFarmsByOwnerId, createFarm } from "@/lib/db/farms";
import {
  farmNotFoundResponse,
  farmServerError,
  requireFarmAuthUser,
} from "@/lib/farms/api-utils";
import { serializeFarm, serializeFarms } from "@/lib/farms/serialize";

const createFarmSchema = z.object({
  name: z.string().min(2),
  location: z.string().min(1),
  landSize: z.number().positive(),
  landUnit: z.enum(["bigha", "acre", "hectare"]),
  soilType: z.enum(["clay", "loam", "sandy", "silt"]),
});

export async function GET() {
  const auth = await requireFarmAuthUser();
  if ("error" in auth) return auth.error;

  try {
    const farms = await findFarmsByOwnerId(auth.userId);
    return NextResponse.json({ farms: serializeFarms(farms) });
  } catch {
    return farmServerError();
  }
}

export async function POST(request: Request) {
  const auth = await requireFarmAuthUser();
  if ("error" in auth) return auth.error;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const parsed = createFarmSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  try {
    const farm = await createFarm(auth.userId, parsed.data);
    return NextResponse.json({ farm: serializeFarm(farm) }, { status: 201 });
  } catch {
    return farmServerError();
  }
}
