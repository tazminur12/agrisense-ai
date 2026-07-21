import type { DiseaseAnalysisResult } from "@/components/disease-detection/disease-detection-data";
import type { TranslationKey } from "@/lib/translations";

export type DemoSample = {
  id: string;
  cropId: string;
  cropNameKey: TranslationKey;
  image: string;
  labelKey: TranslationKey;
  result: DiseaseAnalysisResult;
};

export const demoSamples: DemoSample[] = [
  {
    id: "tomato-late-blight",
    cropId: "crop-3",
    cropNameKey: "demoPage.sampleTomato",
    image: "https://images.unsplash.com/photo-1592841281169-0f57acffd7b1?w=800&q=80",
    labelKey: "demoPage.sampleTomatoLabel",
    result: {
      diseaseName: { bn: "লেট ব্লাইট", en: "Late Blight" },
      confidence: 0.94,
      cause: {
        bn: "Phytophthora infestans ছত্রাকের সংক্রমণ, আর্দ্র ও ঠান্ডা আবহাওয়ায় দ্রুত ছড়ায়।",
        en: "Infection by Phytophthora infestans fungus, spreading quickly in humid and cool weather.",
      },
      treatment: {
        bn: [
          "আক্রান্ত পাতা তুলে ফেলুন ও পুড়িয়ে ফেলুন",
          "সেচ কমিয়ে পাতার আর্দ্রতা কমান",
          "তামা-ভিত্তিক ছত্রাকনাশক প্রয়োগ করুন",
        ],
        en: [
          "Remove and destroy infected leaves",
          "Reduce irrigation to lower leaf moisture",
          "Apply copper-based fungicide",
        ],
      },
      pesticide: {
        bn: "ম্যানকোজেব ৭৫% WP — ২ গ্রাম/লিটার পানিতে মিশিয়ে ৭–১০ দিন পর পর স্প্রে করুন",
        en: "Mancozeb 75% WP — mix 2g per liter, spray every 7–10 days",
      },
    },
  },
  {
    id: "corn-rust",
    cropId: "crop-2",
    cropNameKey: "demoPage.sampleCorn",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
    labelKey: "demoPage.sampleCornLabel",
    result: {
      diseaseName: { bn: "ভুট্টার মরিচা রোগ", en: "Common Rust" },
      confidence: 0.91,
      cause: {
        bn: "Puccinia sorghi ছত্রাক; বৃষ্টি ও আর্দ্রতায় ছড়ায়।",
        en: "Puccinia sorghi fungus; spreads in rain and high humidity.",
      },
      treatment: {
        bn: [
          "রোগ প্রতিরোধী জাত ব্যবহার করুন",
          "ক্ষেতে বায়ু চলাচল নিশ্চিত করুন",
          "প্রাথমিক লক্ষণে ছত্রাকনাশক স্প্রে করুন",
        ],
        en: [
          "Use resistant varieties",
          "Ensure good air circulation in the field",
          "Spray fungicide at early symptoms",
        ],
      },
      pesticide: {
        bn: "প্রোপিকোনাজোল ২৫% EC — নির্দেশনা অনুযায়ী স্প্রে",
        en: "Propiconazole 25% EC — spray as directed",
      },
    },
  },
  {
    id: "potato-healthy",
    cropId: "crop-4",
    cropNameKey: "demoPage.samplePotato",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800&q=80",
    labelKey: "demoPage.samplePotatoLabel",
    result: {
      diseaseName: { bn: "সুস্থ গাছ", en: "Healthy Plant" },
      confidence: 0.96,
      cause: {
        bn: "কোনো রোগের লক্ষণ পাওয়া যায়নি।",
        en: "No disease symptoms detected.",
      },
      treatment: {
        bn: [
          "নিয়মিত পর্যবেক্ষণ চালিয়ে যান",
          "সুষম সার ও সেচ বজায় রাখুন",
          "পরবর্তী সপ্তাহে আবার পরীক্ষা করুন",
        ],
        en: [
          "Continue regular monitoring",
          "Maintain balanced fertilizer and irrigation",
          "Re-check next week",
        ],
      },
      pesticide: {
        bn: "প্রয়োজন নেই — প্রতিরোধমূলক যত্ন চালিয়ে যান",
        en: "Not required — continue preventive care",
      },
    },
  },
];

export const demoSupportedCrops: {
  id: string;
  nameKey: TranslationKey;
}[] = [
  { id: "crop-2", nameKey: "demoPage.sampleCorn" },
  { id: "crop-3", nameKey: "demoPage.sampleTomato" },
  { id: "crop-4", nameKey: "demoPage.samplePotato" },
];
