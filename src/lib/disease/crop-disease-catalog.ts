/**
 * Preferred Vision disease catalogs for priority BD crops.
 * Prompts steer the model toward these slugs so curated knowledge can match.
 */

export type CropDiseaseHint = {
  slug: string;
  en: string;
  bn: string;
};

const RICE_DISEASES: CropDiseaseHint[] = [
  { slug: "rice_bacterial_leaf_blight", en: "Bacterial Leaf Blight", bn: "ব্যাকটেরিয়াল লিফ ব্লাইট" },
  { slug: "rice_brown_spot", en: "Brown Spot", bn: "ব্রাউন স্পট" },
  { slug: "rice_leaf_blast", en: "Leaf Blast", bn: "ব্লাস্ট" },
  { slug: "rice_leaf_scald", en: "Leaf Scald", bn: "লিফ স্কাল্ড" },
  { slug: "rice_sheath_blight", en: "Sheath Blight", bn: "শিথ ব্লাইট" },
  { slug: "rice_false_smut", en: "False Smut", bn: "ফলস স্মাট" },
  { slug: "rice_healthy", en: "Healthy", bn: "সুস্থ" },
];

const ONION_DISEASES: CropDiseaseHint[] = [
  { slug: "onion_purple_blotch", en: "Purple Blotch", bn: "পার্পল ব্লচ" },
  { slug: "onion_downy_mildew", en: "Downy Mildew", bn: "ডাউনি মিলডিউ" },
  { slug: "onion_basal_rot", en: "Basal / Neck Rot", bn: "বেসাল/নেক রট" },
  { slug: "onion_stemphylium_blight", en: "Stemphylium Blight", bn: "স্টেমফিলিয়াম ব্লাইট" },
  { slug: "onion_thrips", en: "Thrips Damage", bn: "থ্রিপসের ক্ষতি" },
  { slug: "onion_healthy", en: "Healthy", bn: "সুস্থ" },
];

const CHILI_DISEASES: CropDiseaseHint[] = [
  { slug: "chili_anthracnose", en: "Anthracnose", bn: "অ্যানথ্রাকনোজ" },
  { slug: "chili_bacterial_leaf_spot", en: "Bacterial Leaf Spot", bn: "ব্যাকটেরিয়াল লিফ স্পট" },
  { slug: "chili_leaf_curl", en: "Leaf Curl Virus", bn: "লিফ কার্ল ভাইরাস" },
  { slug: "chili_mosaic", en: "Mosaic Virus", bn: "মোজাইক ভাইরাস" },
  { slug: "chili_powdery_mildew", en: "Powdery Mildew", bn: "পাউডারি মিলডিউ" },
  { slug: "chili_thrips_mites", en: "Thrips / Mite Damage", bn: "থ্রিপস/মাইটের ক্ষতি" },
  { slug: "chili_healthy", en: "Healthy", bn: "সুস্থ" },
];

/** Map crop catalog slug (from crop-mapping) → priority disease hints */
const CATALOG_BY_CROP_SLUG: Record<string, CropDiseaseHint[]> = {
  rice: RICE_DISEASES,
  rice_boro: RICE_DISEASES,
  rice_aman: RICE_DISEASES,
  rice_aus: RICE_DISEASES,
  onion: ONION_DISEASES,
  chili: CHILI_DISEASES,
  chilli: CHILI_DISEASES,
  pepper: CHILI_DISEASES,
};

export function normalizeVisionCropKey(cropSlugOrName: string): string {
  const key = cropSlugOrName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");

  if (key.startsWith("rice")) return "rice";
  if (key.startsWith("onion")) return "onion";
  if (key.startsWith("chili") || key.startsWith("chilli") || key.includes("pepper")) {
    return "chili";
  }
  return key;
}

export function getPreferredDiseasesForCrop(
  cropSlugOrName: string
): CropDiseaseHint[] | null {
  const key = normalizeVisionCropKey(cropSlugOrName);
  return CATALOG_BY_CROP_SLUG[key] ?? CATALOG_BY_CROP_SLUG[cropSlugOrName] ?? null;
}

export function formatDiseaseHintsForPrompt(hints: CropDiseaseHint[]): string {
  return hints
    .map((h) => `- ${h.slug}: ${h.en} / ${h.bn}`)
    .join("\n");
}

/** Priority crops with deepened Vision + knowledge coverage */
export const PRIORITY_VISION_CROPS = ["rice", "onion", "chili"] as const;
