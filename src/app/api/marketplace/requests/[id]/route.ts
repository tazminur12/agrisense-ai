import { NextResponse } from "next/server";
import { z } from "zod";
import { updateBuyerRequestStatus } from "@/lib/db/marketplace";
import { createOrderFromAcceptedRequest } from "@/lib/db/orders";
import { serializeBuyerRequest } from "@/lib/marketplace/serialize";
import { serializeOrder } from "@/lib/orders/serialize";
import { requireAuthUserId } from "@/lib/auth/require-user";
import { isDatabaseConfigured } from "@/lib/prisma";
import { isSupabaseConfigured } from "@/lib/platform-demo";

const patchSchema = z.object({
  status: z.enum(["pending", "accepted", "declined"]),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!isSupabaseConfigured() || !isDatabaseConfigured()) {
    return NextResponse.json({ error: "server_not_configured" }, { status: 503 });
  }

  const userId = await requireAuthUserId();
  if (!userId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  try {
    const updated = await updateBuyerRequestStatus(
      id,
      userId,
      parsed.data.status
    );

    let order = null;
    if (parsed.data.status === "accepted") {
      try {
        const created = await createOrderFromAcceptedRequest(id);
        order = serializeOrder(created);
      } catch {
        order = null;
      }
    }

    return NextResponse.json({
      request: serializeBuyerRequest(updated),
      order,
    });
  } catch (error) {
    if (error instanceof Error && error.message === "request_not_found") {
      return NextResponse.json({ error: "request_not_found" }, { status: 404 });
    }
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
