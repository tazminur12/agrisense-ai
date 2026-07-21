import { NextResponse } from "next/server";
import { z } from "zod";
import {
  createBuyerRequest,
  findBuyerRequestsForSeller,
} from "@/lib/db/marketplace";
import { serializeBuyerRequest } from "@/lib/marketplace/serialize";
import { requireAuthUserId } from "@/lib/auth/require-user";
import { isDatabaseConfigured } from "@/lib/prisma";
import { isSupabaseConfigured } from "@/lib/platform-demo";

function configError() {
  if (!isSupabaseConfigured() || !isDatabaseConfigured()) {
    return NextResponse.json({ error: "server_not_configured" }, { status: 503 });
  }
  return null;
}

export async function GET() {
  const cfg = configError();
  if (cfg) return cfg;

  const userId = await requireAuthUserId();
  if (!userId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  try {
    const requests = await findBuyerRequestsForSeller(userId);
    return NextResponse.json({
      requests: requests.map(serializeBuyerRequest),
    });
  } catch {
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}

const createSchema = z.object({
  listingId: z.string().uuid(),
  buyerName: z.string().min(1),
  quantityWanted: z.number().positive(),
  message: z.string().min(1),
  contactPhone: z.string().regex(/^01[3-9]\d{8}$/),
  contactEmail: z.string().email().optional().or(z.literal("")),
});

export async function POST(request: Request) {
  const cfg = configError();
  if (cfg) return cfg;

  // Buyer requests can be sent while logged in (preferred) or we still require auth
  // for abuse control on the public marketplace.
  const userId = await requireAuthUserId();
  if (!userId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const data = parsed.data;

  try {
    const requestRow = await createBuyerRequest({
      listingId: data.listingId,
      buyerUserId: userId,
      buyerName: data.buyerName,
      quantityWanted: data.quantityWanted,
      message: data.message,
      contactPhone: data.contactPhone,
      contactEmail: data.contactEmail || null,
    });

    return NextResponse.json(
      { request: serializeBuyerRequest(requestRow) },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof Error && error.message === "listing_not_found") {
      return NextResponse.json({ error: "listing_not_found" }, { status: 404 });
    }
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
