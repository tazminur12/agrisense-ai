import { NextResponse } from "next/server";
import { getDashboardSnapshot } from "@/lib/db/dashboard";
import { serializeDashboard } from "@/lib/dashboard/serialize";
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
    const snapshot = await getDashboardSnapshot(userId);
    return NextResponse.json({
      dashboard: serializeDashboard(snapshot),
    });
  } catch (error) {
    console.error("[dashboard]", error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
