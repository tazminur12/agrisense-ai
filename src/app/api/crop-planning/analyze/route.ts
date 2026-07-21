import { NextResponse } from "next/server";
import { z } from "zod";
import {
  buildRecommendations,
  type CropPlanningInput,
} from "@/components/crop-planning/crop-planning-data";
import { requireAuthUserId } from "@/lib/auth/require-user";
import { isDatabaseConfigured } from "@/lib/prisma";
import { isSupabaseConfigured } from "@/lib/platform-demo";

const analyzeSchema = z.object({
  locationId: z.string().min(1),
  landSize: z.number().positive(),
  landUnit: z.enum(["bigha", "acre", "hectare"]),
  season: z.enum(["kharif1", "kharif2", "rabi"]),
  soilType: z.enum(["clay", "loam", "sandy", "silt"]).optional(),
  budget: z.number().positive().optional(),
  farmId: z.string().uuid().optional().nullable(),
});

export async function POST(request: Request) {
  if (!isSupabaseConfigured() || !isDatabaseConfigured()) {
    return NextResponse.json({ error: "server_not_configured" }, { status: 503 });
  }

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

  const parsed = analyzeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const input: CropPlanningInput = {
    locationId: parsed.data.locationId,
    landSize: parsed.data.landSize,
    landUnit: parsed.data.landUnit,
    season: parsed.data.season,
    soilType: parsed.data.soilType,
    budget: parsed.data.budget,
  };

  try {
    let recommendations = buildRecommendations(input);
    if (recommendations.length === 0) {
      recommendations = buildRecommendations({ ...input, budget: undefined });
    }

    return NextResponse.json({
      recommendations,
      meta: {
        analyzedAt: new Date().toISOString(),
        farmId: parsed.data.farmId ?? null,
        engine: "agrisense-seasonal-v1",
      },
    });
  } catch {
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
