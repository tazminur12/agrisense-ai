import { NextResponse, type NextRequest } from "next/server";
import { getCropNamesFromCropId, isCropSupportedByModel } from "@/lib/disease/crop-mapping";
import {
  analyzeCropDiseaseWithVision,
  isVisionDiseaseConfigured,
} from "@/lib/disease/vision-analyze";

export async function POST(request: NextRequest) {
  try {
    if (!isVisionDiseaseConfigured()) {
      return NextResponse.json(
        {
          error: "OPENAI_NOT_CONFIGURED",
          message:
            "OpenAI Vision is not configured. Set OPENAI_API_KEY in environment.",
        },
        { status: 503 }
      );
    }

    const formData = await request.formData();
    const image = formData.get("image");
    const cropId = formData.get("cropId");

    if (!(image instanceof File)) {
      return NextResponse.json(
        { error: "IMAGE_REQUIRED", message: "Image file is required." },
        { status: 400 }
      );
    }

    if (typeof cropId !== "string" || !cropId) {
      return NextResponse.json(
        { error: "CROP_REQUIRED", message: "Crop selection is required." },
        { status: 400 }
      );
    }

    if (!isCropSupportedByModel(cropId)) {
      return NextResponse.json(
        {
          error: "CROP_NOT_SUPPORTED",
          message: "This crop is not supported yet.",
        },
        { status: 400 }
      );
    }

    const crop = getCropNamesFromCropId(cropId);
    if (!crop) {
      return NextResponse.json(
        { error: "CROP_NOT_SUPPORTED", message: "Unknown crop selection." },
        { status: 400 }
      );
    }

    const { result, meta } = await analyzeCropDiseaseWithVision({
      image,
      cropNameEn: crop.en,
      cropNameBn: crop.bn,
    });

    return NextResponse.json({
      ...result,
      meta,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown";

    if (message === "openai_not_configured") {
      return NextResponse.json(
        {
          error: "OPENAI_NOT_CONFIGURED",
          message: "OpenAI Vision is not configured.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        error: "VISION_ANALYSIS_FAILED",
        message: "Disease analysis failed. Please try again with a clearer leaf photo.",
      },
      { status: 502 }
    );
  }
}
