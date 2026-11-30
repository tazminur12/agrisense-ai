import { ALL_CROPS } from "@/components/disease-detection/disease-detection-data";

/**
 * Crop IDs supported by OpenAI Vision disease detection.
 * All catalog crops are supported (no more ML "coming soon" gate).
 */
export const CROP_ID_TO_NAME: Record<
  string,
  { en: string; bn: string; slug: string }
> = Object.fromEntries(
  ALL_CROPS.map((crop) => [
    crop.id,
    {
      en: crop.nameEn,
      bn: crop.nameBn,
      slug: crop.nameEn
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "_")
        .replace(/^_|_$/g, ""),
    },
  ])
);

/** @deprecated kept for compatibility — Vision supports all catalog crops */
export const CROP_ID_TO_ML_CROP: Record<string, string> = Object.fromEntries(
  Object.entries(CROP_ID_TO_NAME).map(([id, value]) => [id, value.slug])
);

export const SUPPORTED_ML_CROP_IDS = new Set(Object.keys(CROP_ID_TO_NAME));

/** No crops are blocked as coming-soon when using Vision. */
export const COMING_SOON_CROP_IDS = new Set<string>();

export function getCropNamesFromCropId(
  cropId: string
): { en: string; bn: string; slug: string } | null {
  return CROP_ID_TO_NAME[cropId] ?? null;
}

export function getMlCropFromCropId(cropId: string): string | null {
  return CROP_ID_TO_NAME[cropId]?.slug ?? null;
}

export function isCropSupportedByModel(cropId: string): boolean {
  return SUPPORTED_ML_CROP_IDS.has(cropId);
}

export function isCropComingSoon(_cropId: string): boolean {
  return false;
}
