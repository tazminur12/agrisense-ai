import {
  NextResponse,
  type NextRequest,
} from "next/server";
import {
  appendLowConfidenceNotice,
  buildAnalysisResult,
  LOW_CONFIDENCE_THRESHOLD,
} from "@/lib/disease/disease-knowledge";
import {
  getMlCropFromCropId,
  isCropSupportedByModel,
} from "@/lib/disease/crop-mapping";

const ML_API_URL = process.env.ML_API_URL ?? "http://127.0.0.1:8000";
const ML_REQUEST_TIMEOUT_MS = 30_000;

interface MlPredictionResponse {
  slug: string;
  disease_en: string;
  disease_bn: string;
  confidence: number;
  crop: string;
  is_healthy: boolean;
  top_predictions: Array<{
    slug: string;
    disease_en: string;
    disease_bn: string;
    confidence: number;
  }>;
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const image = formData.get("image");
    const cropId = formData.get("cropId");

    if (!(image instanceof File)) {
      return NextResponse.json(
        { error: "IMAGE_REQUIRED", message: "Image file is required." },
        { status: 400 },
      );
    }

    if (typeof cropId !== "string" || !cropId) {
      return NextResponse.json(
        { error: "CROP_REQUIRED", message: "Crop selection is required." },
        { status: 400 },
      );
    }

    if (!isCropSupportedByModel(cropId)) {
      return NextResponse.json(
        {
          error: "CROP_NOT_SUPPORTED",
          message: "No trained model is available for this crop yet.",
        },
        { status: 400 },
      );
    }

    const mlCrop = getMlCropFromCropId(cropId);
    if (!mlCrop) {
      return NextResponse.json(
        { error: "CROP_NOT_SUPPORTED", message: "Unknown crop selection." },
        { status: 400 },
      );
    }

    const mlForm = new FormData();
    mlForm.append("image", image, image.name || "crop.jpg");
    mlForm.append("crop", mlCrop);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), ML_REQUEST_TIMEOUT_MS);

    let mlResponse: Response;
    try {
      mlResponse = await fetch(`${ML_API_URL}/predict`, {
        method: "POST",
        body: mlForm,
        signal: controller.signal,
      });
    } catch (error) {
      const isAbort = error instanceof Error && error.name === "AbortError";
      return NextResponse.json(
        {
          error: isAbort ? "ML_TIMEOUT" : "ML_UNAVAILABLE",
          message: isAbort
            ? "Model inference timed out. Please try again."
            : "ML service is not running. Start it with: cd ml && uvicorn api.main:app --reload --port 8000",
        },
        { status: 503 },
      );
    } finally {
      clearTimeout(timeout);
    }

    if (!mlResponse.ok) {
      const errorBody = (await mlResponse.json().catch(() => null)) as
        | { detail?: string }
        | null;

      return NextResponse.json(
        {
          error: mlResponse.status === 503 ? "MODEL_NOT_TRAINED" : "ML_ERROR",
          message:
            errorBody?.detail ??
            "Disease analysis failed. Check that the model is trained and the ML server is running.",
        },
        { status: mlResponse.status >= 400 ? mlResponse.status : 502 },
      );
    }

    const prediction = (await mlResponse.json()) as MlPredictionResponse;
    const isLowConfidence = prediction.confidence < LOW_CONFIDENCE_THRESHOLD;

    const result = appendLowConfidenceNotice(
      buildAnalysisResult(
        prediction.slug,
        prediction.disease_en,
        prediction.disease_bn,
        prediction.confidence,
      ),
      isLowConfidence,
    );

    return NextResponse.json({
      ...result,
      meta: {
        slug: prediction.slug,
        crop: prediction.crop,
        isHealthy: prediction.is_healthy,
        isLowConfidence,
        topPredictions: prediction.top_predictions,
        modelSource: "custom-efficientnet-b0",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "INTERNAL_ERROR", message: "Unexpected error during analysis." },
      { status: 500 },
    );
  }
}
