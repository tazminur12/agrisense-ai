import { NextResponse } from "next/server";
import { findListingsBySeller } from "@/lib/db/marketplace";
import { serializeListing } from "@/lib/marketplace/serialize";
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
    const listings = await findListingsBySeller(userId);
    return NextResponse.json({
      listings: listings.map(serializeListing),
    });
  } catch {
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
