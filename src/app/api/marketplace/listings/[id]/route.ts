import { NextResponse } from "next/server";
import { z } from "zod";
import {
  deleteListing,
  updateListingStatus,
} from "@/lib/db/marketplace";
import { serializeListing } from "@/lib/marketplace/serialize";
import { requireAuthUserId } from "@/lib/auth/require-user";
import { isDatabaseConfigured } from "@/lib/prisma";
import { isSupabaseConfigured } from "@/lib/platform-demo";

function configError() {
  if (!isSupabaseConfigured() || !isDatabaseConfigured()) {
    return NextResponse.json({ error: "server_not_configured" }, { status: 503 });
  }
  return null;
}

const patchSchema = z.object({
  status: z.enum(["active", "sold", "expired"]),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const cfg = configError();
  if (cfg) return cfg;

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
    const listing = await updateListingStatus(id, userId, parsed.data.status);
    return NextResponse.json({ listing: serializeListing(listing) });
  } catch (error) {
    if (error instanceof Error && error.message === "listing_not_found") {
      return NextResponse.json({ error: "listing_not_found" }, { status: 404 });
    }
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const cfg = configError();
  if (cfg) return cfg;

  const userId = await requireAuthUserId();
  if (!userId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;

  try {
    await deleteListing(id, userId);
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof Error && error.message === "listing_not_found") {
      return NextResponse.json({ error: "listing_not_found" }, { status: 404 });
    }
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
