import { NextResponse } from "next/server";
import { z } from "zod";
import { updateOrder } from "@/lib/db/orders";
import { serializeOrder } from "@/lib/orders/serialize";
import { requireAuthUserId } from "@/lib/auth/require-user";
import { isDatabaseConfigured } from "@/lib/prisma";
import { isSupabaseConfigured } from "@/lib/platform-demo";

const patchSchema = z.object({
  paymentMethod: z.enum(["cod", "bkash", "nagad", "bank"]).optional(),
  paymentStatus: z
    .enum(["unpaid", "pending", "paid", "failed", "refunded"])
    .optional(),
  paymentTxnId: z.string().nullable().optional(),
  paymentNote: z.string().nullable().optional(),
  deliveryStatus: z
    .enum(["preparing", "ready", "out_for_delivery", "delivered", "cancelled"])
    .optional(),
  deliveryMethod: z.enum(["pickup", "dropoff"]).optional(),
  deliveryAddress: z.string().nullable().optional(),
  deliveryNote: z.string().nullable().optional(),
  scheduledAt: z.string().datetime().nullable().optional(),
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

  const data = parsed.data;

  try {
    const order = await updateOrder(id, userId, {
      paymentMethod: data.paymentMethod,
      paymentStatus: data.paymentStatus,
      paymentTxnId: data.paymentTxnId,
      paymentNote: data.paymentNote,
      deliveryStatus: data.deliveryStatus,
      deliveryMethod: data.deliveryMethod,
      deliveryAddress: data.deliveryAddress,
      deliveryNote: data.deliveryNote,
      scheduledAt:
        data.scheduledAt === undefined
          ? undefined
          : data.scheduledAt
            ? new Date(data.scheduledAt)
            : null,
    });

    return NextResponse.json({ order: serializeOrder(order) });
  } catch (error) {
    if (error instanceof Error && error.message === "order_not_found") {
      return NextResponse.json({ error: "order_not_found" }, { status: 404 });
    }
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
