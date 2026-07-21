/**
 * Maps dashboard crop IDs to ML model slugs.
 * Only crops listed here are passed to the Python inference API.
 * All others show a "coming soon" notice instead of an error.
 */

// rice (crop-1) removed — model not trained on rice yet (dataset unavailable)
export const CROP_ID_TO_ML_CROP: Record<string, string> = {
  "crop-2": "corn",
  "crop-3": "tomato",
  "crop-4": "potato",
};

/** Crops the model can classify. */
export const SUPPORTED_ML_CROP_IDS = new Set(Object.keys(CROP_ID_TO_ML_CROP));

/**
 * Crops that exist in the UI but the model hasn't been trained on yet.
 * When selected, the UI should show a "model coming soon" badge instead of an error.
 */
export const COMING_SOON_CROP_IDS = new Set([
  "crop-1",  // Rice (Boro) — dataset not downloaded yet
  "crop-5",  // Onion
  "crop-6",  // Chili
  "crop-7",  // Brinjal
  "crop-8",  // Cucumber
  "crop-9",  // Pumpkin
  "crop-10", // Sweet Gourd
  "crop-11", // Okra
  "crop-12", // Jute
  "crop-13", // Mustard
  "crop-14", // Wheat
  "crop-15", // Lentil
  "crop-16", // Chickpea
  "crop-17", // Sugarcane
  "crop-18", // Banana
  "crop-19", // Papaya
  "crop-20", // Mango
]);

export function getMlCropFromCropId(cropId: string): string | null {
  return CROP_ID_TO_ML_CROP[cropId] ?? null;
}

export function isCropSupportedByModel(cropId: string): boolean {
  return SUPPORTED_ML_CROP_IDS.has(cropId);
}

export function isCropComingSoon(cropId: string): boolean {
  return COMING_SOON_CROP_IDS.has(cropId);
}
