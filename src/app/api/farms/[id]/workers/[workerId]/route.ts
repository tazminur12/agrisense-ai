import { NextResponse } from "next/server";
import { z } from "zod";
import { updateFarmWorkerAttendance } from "@/lib/db/farms";
import {
  farmNotFoundResponse,
  farmServerError,
  requireFarmAuthUser,
} from "@/lib/farms/api-utils";
import { serializeFarm } from "@/lib/farms/serialize";

const attendanceSchema = z.object({
  presentToday: z.boolean(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string; workerId: string }> }
) {
  const auth = await requireFarmAuthUser();
  if ("error" in auth) return auth.error;

  const { id, workerId } = await context.params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const parsed = attendanceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  try {
    const farm = await updateFarmWorkerAttendance(
      id,
      auth.userId,
      workerId,
      parsed.data.presentToday
    );
    if (!farm) return farmNotFoundResponse();
    return NextResponse.json({ farm: serializeFarm(farm) });
  } catch (error) {
    if (error instanceof Error && error.message === "farm_not_found") {
      return farmNotFoundResponse();
    }
    return farmServerError();
  }
}
