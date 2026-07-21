import { NextResponse } from "next/server";
import { findOrdersBySeller } from "@/lib/db/orders";
import { serializeOrder } from "@/lib/orders/serialize";
import { requireAuthUserId } from "@/lib/auth/require-user";
import { isDatabaseConfigured } from "@/lib/prisma";
import { isSupabaseConfigured } from "@/lib/platform-demo";

export async function GET() {
  if (!isSupabaseConfigured() || !isDatabaseConfigured()) {
    return NextResponse.json({ error: "server_not_configured" }, { status: 503 });
  }

  const userId = await requireAuthUserId();
  if (!userId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  try {
    const orders = await findOrdersBySeller(userId);
    return NextResponse.json({
      orders: orders.map(serializeOrder),
    });
  } catch {
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
