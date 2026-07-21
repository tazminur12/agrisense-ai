import { NextResponse } from "next/server";
import { z } from "zod";
import { createCropPlan, findCropPlansByUser } from "@/lib/db/crop-planning";
import { serializeSavedCropPlan } from "@/lib/crop-planning/serialize";
import { requireAuthUserId } from "@/lib/auth/require-user";
import { isDatabaseConfigured } from "@/lib/prisma";
import { isSupabaseConfigured } from "@/lib/platform-demo";
import type { Prisma } from "@prisma/client";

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
    const plans = await findCropPlansByUser(userId);
    return NextResponse.json({
      plans: plans.map(serializeSavedCropPlan),
    });
  } catch {
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}

const saveSchema = z.object({
  farmId: z.string().uuid().nullable().optional(),
  locationId: z.string().min(1),
  landSize: z.number().positive(),
  landUnit: z.enum(["bigha", "acre", "hectare"]),
  season: z.enum(["kharif1", "kharif2", "rabi"]),
  soilType: z.enum(["clay", "loam", "sandy", "silt"]).nullable().optional(),
  budget: z.number().positive().nullable().optional(),
  cropId: z.string().optional(),
  chosenCropBn: z.string().min(1),
  chosenCropEn: z.string().min(1),
  estimatedProfit: z.number(),
  estimatedCost: z.number().optional(),
  expectedYieldValue: z.number().optional(),
  expectedYieldUnitBn: z.string().optional(),
  expectedYieldUnitEn: z.string().optional(),
  roi: z.number().optional(),
  matchScore: z.number().optional(),
  costBreakdown: z
    .object({
      seeds: z.number(),
      fertilizer: z.number(),
      labor: z.number(),
      pesticide: z.number(),
      irrigation: z.number(),
    })
    .optional(),
  timeline: z
    .object({
      plantingWeek: z.number(),
      careWeeks: z.number(),
      harvestWeek: z.number(),
    })
    .optional(),
  riskFactors: z
    .array(z.object({ bn: z.string(), en: z.string() }))
    .optional(),
  recommendations: z.unknown().optional(),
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

  const parsed = saveSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const data = parsed.data;

  try {
    const plan = await createCropPlan({
      userId,
      farmId: data.farmId,
      locationId: data.locationId,
      landSize: data.landSize,
      landUnit: data.landUnit,
      season: data.season,
      soilType: data.soilType,
      budget: data.budget,
      cropId: data.cropId,
      chosenCropBn: data.chosenCropBn,
      chosenCropEn: data.chosenCropEn,
      estimatedProfit: data.estimatedProfit,
      estimatedCost: data.estimatedCost,
      expectedYieldValue: data.expectedYieldValue,
      expectedYieldUnitBn: data.expectedYieldUnitBn,
      expectedYieldUnitEn: data.expectedYieldUnitEn,
      roi: data.roi,
      matchScore: data.matchScore,
      costSeeds: data.costBreakdown?.seeds,
      costFertilizer: data.costBreakdown?.fertilizer,
      costLabor: data.costBreakdown?.labor,
      costPesticide: data.costBreakdown?.pesticide,
      costIrrigation: data.costBreakdown?.irrigation,
      plantingWeek: data.timeline?.plantingWeek,
      careWeeks: data.timeline?.careWeeks,
      harvestWeek: data.timeline?.harvestWeek,
      riskFactorsBn: data.riskFactors?.map((r) => r.bn) ?? [],
      riskFactorsEn: data.riskFactors?.map((r) => r.en) ?? [],
      recommendations: data.recommendations as Prisma.InputJsonValue | undefined,
    });

    return NextResponse.json(
      { plan: serializeSavedCropPlan(plan) },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof Error && error.message === "farm_not_found") {
      return NextResponse.json({ error: "farm_not_found" }, { status: 404 });
    }
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
