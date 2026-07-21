import { NextResponse } from "next/server";
import { z } from "zod";
import {
  createListing,
  findActiveListings,
} from "@/lib/db/marketplace";
import { serializeListing } from "@/lib/marketplace/serialize";
import { requireAuthUserId } from "@/lib/auth/require-user";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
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

  try {
    const listings = await findActiveListings();
    return NextResponse.json({
      listings: listings.map(serializeListing),
    });
  } catch {
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}

const createSchema = z.object({
  nameBn: z.string().min(1),
  nameEn: z.string().min(1),
  category: z.enum(["vegetables", "fruits", "grains", "dairy"]),
  quantity: z.number().positive(),
  unitBn: z.string().min(1),
  unitEn: z.string().min(1),
  pricePerUnit: z.number().positive(),
  descriptionBn: z.string().min(1),
  descriptionEn: z.string().min(1),
  cropTypeBn: z.string().optional(),
  cropTypeEn: z.string().optional(),
  images: z.array(z.string().min(1)).max(4).optional(),
  locationBn: z.string().optional(),
  locationEn: z.string().optional(),
});

export async function POST(request: Request) {
  const cfg = configError();
  if (cfg) return cfg;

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
    const profile = await prisma.profile.findUnique({
      where: { id: userId },
      select: { location: true, fullName: true },
    });

    const location = profile?.location?.trim() || "বাংলাদেশ";

    const listing = await createListing({
      sellerId: userId,
      nameBn: data.nameBn,
      nameEn: data.nameEn,
      category: data.category,
      cropTypeBn: data.cropTypeBn ?? data.nameBn,
      cropTypeEn: data.cropTypeEn ?? data.nameEn,
      quantity: data.quantity,
      unitBn: data.unitBn,
      unitEn: data.unitEn,
      pricePerUnit: data.pricePerUnit,
      descriptionBn: data.descriptionBn,
      descriptionEn: data.descriptionEn,
      images: data.images ?? [],
      locationBn: data.locationBn ?? location,
      locationEn: data.locationEn ?? location,
    });

    return NextResponse.json(
      { listing: serializeListing(listing) },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
