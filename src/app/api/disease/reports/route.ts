import { NextResponse } from "next/server";
import { z } from "zod";
import {
  createDiseaseReport,
  findDiseaseReportsByUser,
} from "@/lib/db/disease";
import { serializeDiseaseHistoryReport } from "@/lib/disease/serialize";
import { requireAuthUserId } from "@/lib/auth/require-user";
import { isDatabaseConfigured } from "@/lib/prisma";
import { isSupabaseConfigured } from "@/lib/platform-demo";
import {
  isCloudinaryConfigured,
  uploadImageToCloudinary,
} from "@/lib/cloudinary";

function configError() {
  if (!isSupabaseConfigured() || !isDatabaseConfigured()) {
    return NextResponse.json({ error: "server_not_configured" }, { status: 503 });
  }
  return null;
}

export async function GET(request: Request) {
  const cfg = configError();
  if (cfg) return cfg;

  const userId = await requireAuthUserId();
  if (!userId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const farmId = searchParams.get("farmId") ?? undefined;
  const from = searchParams.get("from");
  const to = searchParams.get("to");

  try {
    const reports = await findDiseaseReportsByUser(userId, {
      farmId,
      from: from ? new Date(from) : undefined,
      to: to ? new Date(to) : undefined,
    });

    return NextResponse.json({
      reports: reports.map(serializeDiseaseHistoryReport),
    });
  } catch {
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}

const saveJsonSchema = z.object({
  farmId: z.string().uuid().nullable().optional(),
  cropId: z.string().min(1),
  cropNameBn: z.string().min(1),
  cropNameEn: z.string().min(1),
  imageUrl: z.string().url().optional(),
  diseaseSlug: z.string().min(1),
  diseaseNameBn: z.string().min(1),
  diseaseNameEn: z.string().min(1),
  confidence: z.number().min(0).max(100),
  isHealthy: z.boolean().optional(),
  isLowConfidence: z.boolean().optional(),
  causeBn: z.string().min(1),
  causeEn: z.string().min(1),
  treatmentBn: z.array(z.string()),
  treatmentEn: z.array(z.string()),
  pesticideBn: z.string().min(1),
  pesticideEn: z.string().min(1),
  topPredictions: z.unknown().optional(),
  modelSource: z.string().optional(),
});

export async function POST(request: Request) {
  const cfg = configError();
  if (cfg) return cfg;

  const userId = await requireAuthUserId();
  if (!userId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const contentType = request.headers.get("content-type") ?? "";

  try {
    if (contentType.includes("multipart/form-data")) {
      if (!isCloudinaryConfigured()) {
        return NextResponse.json(
          { error: "cloudinary_not_configured" },
          { status: 503 }
        );
      }

      const formData = await request.formData();
      const image = formData.get("image");
      const payloadRaw = formData.get("payload");

      if (!(image instanceof File) || typeof payloadRaw !== "string") {
        return NextResponse.json({ error: "invalid_request" }, { status: 400 });
      }

      let payloadJson: unknown;
      try {
        payloadJson = JSON.parse(payloadRaw);
      } catch {
        return NextResponse.json({ error: "invalid_request" }, { status: 400 });
      }

      const parsed = saveJsonSchema.safeParse(payloadJson);
      if (!parsed.success) {
        return NextResponse.json({ error: "invalid_request" }, { status: 400 });
      }

      const imageUrl = await uploadImageToCloudinary(
        image,
        "agrisense/disease"
      );

      const report = await createDiseaseReport({
        userId,
        farmId: parsed.data.farmId,
        cropId: parsed.data.cropId,
        cropNameBn: parsed.data.cropNameBn,
        cropNameEn: parsed.data.cropNameEn,
        imageUrl,
        diseaseSlug: parsed.data.diseaseSlug,
        diseaseNameBn: parsed.data.diseaseNameBn,
        diseaseNameEn: parsed.data.diseaseNameEn,
        confidence: parsed.data.confidence,
        isHealthy: parsed.data.isHealthy,
        isLowConfidence: parsed.data.isLowConfidence,
        causeBn: parsed.data.causeBn,
        causeEn: parsed.data.causeEn,
        treatmentBn: parsed.data.treatmentBn,
        treatmentEn: parsed.data.treatmentEn,
        pesticideBn: parsed.data.pesticideBn,
        pesticideEn: parsed.data.pesticideEn,
        topPredictions: parsed.data.topPredictions as
          | import("@prisma/client").Prisma.InputJsonValue
          | undefined,
        modelSource: parsed.data.modelSource,
      });

      return NextResponse.json(
        { report: serializeDiseaseHistoryReport(report) },
        { status: 201 }
      );
    }

    const body = await request.json();
    const parsed = saveJsonSchema.safeParse(body);
    if (!parsed.success || !parsed.data.imageUrl) {
      return NextResponse.json({ error: "invalid_request" }, { status: 400 });
    }

    const report = await createDiseaseReport({
      userId,
      farmId: parsed.data.farmId,
      cropId: parsed.data.cropId,
      cropNameBn: parsed.data.cropNameBn,
      cropNameEn: parsed.data.cropNameEn,
      imageUrl: parsed.data.imageUrl,
      diseaseSlug: parsed.data.diseaseSlug,
      diseaseNameBn: parsed.data.diseaseNameBn,
      diseaseNameEn: parsed.data.diseaseNameEn,
      confidence: parsed.data.confidence,
      isHealthy: parsed.data.isHealthy,
      isLowConfidence: parsed.data.isLowConfidence,
      causeBn: parsed.data.causeBn,
      causeEn: parsed.data.causeEn,
      treatmentBn: parsed.data.treatmentBn,
      treatmentEn: parsed.data.treatmentEn,
      pesticideBn: parsed.data.pesticideBn,
      pesticideEn: parsed.data.pesticideEn,
      topPredictions: parsed.data.topPredictions as
        | import("@prisma/client").Prisma.InputJsonValue
        | undefined,
      modelSource: parsed.data.modelSource,
    });

    return NextResponse.json(
      { report: serializeDiseaseHistoryReport(report) },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof Error && error.message === "farm_not_found") {
      return NextResponse.json({ error: "farm_not_found" }, { status: 404 });
    }
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
