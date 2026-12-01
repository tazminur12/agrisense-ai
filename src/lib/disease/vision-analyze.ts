import { z } from "zod";
import { getOpenAIClient, isOpenAIConfigured } from "@/lib/assistant/openai";
import { OPENAI_VISION_MODEL } from "@/lib/assistant/prompt";
import {
  appendLowConfidenceNotice,
  buildAnalysisResult,
  LOW_CONFIDENCE_THRESHOLD,
} from "@/lib/disease/disease-knowledge";
import {
  formatDiseaseHintsForPrompt,
  getPreferredDiseasesForCrop,
  normalizeVisionCropKey,
} from "@/lib/disease/crop-disease-catalog";
import type { DiseaseAnalysisResult } from "@/components/disease-detection/disease-detection-data";
import type { DiseaseAnalysisMeta } from "@/lib/disease/analyze";

const visionResultSchema = z.object({
  slug: z.string().min(1),
  disease_en: z.string().min(1),
  disease_bn: z.string().min(1),
  confidence: z.number().min(0).max(100),
  is_healthy: z.boolean(),
  cause_bn: z.string().optional(),
  cause_en: z.string().optional(),
  treatment_bn: z.array(z.string()).optional(),
  treatment_en: z.array(z.string()).optional(),
  pesticide_bn: z.string().optional(),
  pesticide_en: z.string().optional(),
  top_predictions: z
    .array(
      z.object({
        slug: z.string(),
        disease_en: z.string(),
        disease_bn: z.string(),
        confidence: z.number(),
      })
    )
    .optional(),
});

export type VisionDiseasePrediction = z.infer<typeof visionResultSchema>;

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "")
    .slice(0, 80);
}

function resolvePreferredSlug(
  rawSlug: string,
  cropKey: string,
  preferred: ReturnType<typeof getPreferredDiseasesForCrop>
): string {
  const normalized = slugify(rawSlug);
  if (!preferred || preferred.length === 0) return normalized;

  const exact = preferred.find((h) => h.slug === normalized);
  if (exact) return exact.slug;

  const withoutPrefix = normalized.replace(new RegExp(`^${cropKey}_`), "");
  const bySuffix = preferred.find(
    (h) =>
      h.slug === `${cropKey}_${withoutPrefix}` ||
      h.slug.endsWith(`_${withoutPrefix}`) ||
      withoutPrefix && h.slug.includes(withoutPrefix)
  );
  if (bySuffix) return bySuffix.slug;

  if (normalized.includes("healthy")) {
    const healthy = preferred.find((h) => h.slug.endsWith("_healthy"));
    if (healthy) return healthy.slug;
  }

  return normalized.startsWith(`${cropKey}_`)
    ? normalized
    : `${cropKey}_${normalized}`;
}

async function fileToDataUrl(file: File): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer());
  const mime = file.type || "image/jpeg";
  return `data:${mime};base64,${buffer.toString("base64")}`;
}

function extractJsonObject(text: string): unknown {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced?.[1]?.trim() ?? trimmed;
  const start = candidate.indexOf("{");
  const end = candidate.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) {
    throw new Error("invalid_vision_json");
  }
  return JSON.parse(candidate.slice(start, end + 1));
}

export function isVisionDiseaseConfigured(): boolean {
  return isOpenAIConfigured();
}

export async function analyzeCropDiseaseWithVision(input: {
  image: File;
  cropNameEn: string;
  cropNameBn: string;
}): Promise<{
  result: DiseaseAnalysisResult;
  meta: DiseaseAnalysisMeta;
}> {
  if (!isOpenAIConfigured()) {
    throw new Error("openai_not_configured");
  }

  const dataUrl = await fileToDataUrl(input.image);
  const client = getOpenAIClient();
  const cropKey = normalizeVisionCropKey(input.cropNameEn);
  const preferred = getPreferredDiseasesForCrop(cropKey);
  const preferredBlock = preferred
    ? `\nPreferred disease catalog for this crop (use these slugs when they fit):\n${formatDiseaseHintsForPrompt(preferred)}\nIf none fit, invent a clear snake_case slug prefixed with "${cropKey}_".`
    : `\nUse a snake_case slug prefixed with "${cropKey}_" when possible.`;

  const completion = await client.chat.completions.create({
    model: OPENAI_VISION_MODEL,
    temperature: 0.2,
    max_tokens: 900,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: `You are AgriSense crop disease vision expert for Bangladesh farmers.
Analyze the leaf/plant photo for the given crop and return ONLY valid JSON with this shape:
{
  "slug": "snake_case_id",
  "disease_en": "English disease or Healthy",
  "disease_bn": "Bangla disease name",
  "confidence": 0-100,
  "is_healthy": true/false,
  "cause_bn": "short Bangla cause",
  "cause_en": "short English cause",
  "treatment_bn": ["step1", "step2", "step3"],
  "treatment_en": ["step1", "step2", "step3"],
  "pesticide_bn": "Bangla pesticide guidance or Not required",
  "pesticide_en": "English pesticide guidance or Not required",
  "top_predictions": [
    {"slug":"...","disease_en":"...","disease_bn":"...","confidence":0-100}
  ]
}
Rules:
- Prefer Bangladesh-relevant diseases/pests for rice (ধান), onion (পেঁয়াজ), chili (মরিচ), and other local crops.
- If healthy, set is_healthy true and disease names to Healthy / সুস্থ.
- confidence is integer-like number 0-100.
- Keep treatments practical for smallholder farmers (IPM first).
- Never invent banned chemicals.${preferredBlock}`,
      },
      {
        role: "user",
        content: [
          {
            type: "text",
            text: `Crop: ${input.cropNameEn} (${input.cropNameBn}). Diagnose disease/pest from this image.`,
          },
          {
            type: "image_url",
            image_url: { url: dataUrl, detail: "high" },
          },
        ],
      },
    ],
  });

  const raw = completion.choices[0]?.message?.content?.trim();
  if (!raw) {
    throw new Error("empty_vision_reply");
  }

  const parsed = visionResultSchema.parse(extractJsonObject(raw));
  const slug = resolvePreferredSlug(
    parsed.slug || slugify(parsed.disease_en),
    cropKey,
    preferred
  );
  const confidence = Math.round(parsed.confidence);

  // Prefer curated knowledge base when slug matches; otherwise use vision text.
  let result = buildAnalysisResult(
    slug,
    parsed.disease_en,
    parsed.disease_bn,
    confidence
  );

  const knowledgeMissing =
    result.cause.en.includes("not yet available") ||
    result.cause.bn.includes("এখনো যোগ করা হয়নি");

  if (knowledgeMissing) {
    result = {
      diseaseName: { bn: parsed.disease_bn, en: parsed.disease_en },
      confidence,
      cause: {
        bn: parsed.cause_bn?.trim() || result.cause.bn,
        en: parsed.cause_en?.trim() || result.cause.en,
      },
      treatment: {
        bn:
          parsed.treatment_bn && parsed.treatment_bn.length > 0
            ? parsed.treatment_bn
            : result.treatment.bn,
        en:
          parsed.treatment_en && parsed.treatment_en.length > 0
            ? parsed.treatment_en
            : result.treatment.en,
      },
      pesticide: {
        bn: parsed.pesticide_bn?.trim() || result.pesticide.bn,
        en: parsed.pesticide_en?.trim() || result.pesticide.en,
      },
    };
  }

  const isLowConfidence = confidence < LOW_CONFIDENCE_THRESHOLD;
  result = appendLowConfidenceNotice(result, isLowConfidence);

  const topPredictions =
    parsed.top_predictions && parsed.top_predictions.length > 0
      ? parsed.top_predictions
      : [
          {
            slug,
            disease_en: parsed.disease_en,
            disease_bn: parsed.disease_bn,
            confidence,
          },
        ];

  return {
    result,
    meta: {
      slug,
      crop: cropKey,
      isHealthy: parsed.is_healthy,
      isLowConfidence,
      topPredictions,
      modelSource: `openai-vision:${OPENAI_VISION_MODEL}`,
    },
  };
}
