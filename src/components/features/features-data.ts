import type { TranslationKey } from "@/lib/translations";
import {
  Bot,
  CloudSun,
  Microscope,
  ShoppingCart,
  Sprout,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export const detailedFeatures: {
  id: string;
  icon: LucideIcon;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  longDescKey: TranslationKey;
  bulletKeys: TranslationKey[];
  image: string;
}[] = [
  {
    id: "disease",
    icon: Microscope,
    titleKey: "features.diseaseTitle",
    descKey: "features.diseaseDesc",
    longDescKey: "featuresPage.diseaseLongDesc",
    bulletKeys: [
      "featuresPage.diseaseBullet1",
      "featuresPage.diseaseBullet2",
      "featuresPage.diseaseBullet3",
    ],
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
  },
  {
    id: "weather",
    icon: CloudSun,
    titleKey: "features.weatherTitle",
    descKey: "features.weatherDesc",
    longDescKey: "featuresPage.weatherLongDesc",
    bulletKeys: [
      "featuresPage.weatherBullet1",
      "featuresPage.weatherBullet2",
      "featuresPage.weatherBullet3",
    ],
    image:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&q=80",
  },
  {
    id: "crop",
    icon: TrendingUp,
    titleKey: "features.cropTitle",
    descKey: "features.cropDesc",
    longDescKey: "featuresPage.cropLongDesc",
    bulletKeys: [
      "featuresPage.cropBullet1",
      "featuresPage.cropBullet2",
      "featuresPage.cropBullet3",
    ],
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
  },
  {
    id: "farm",
    icon: Sprout,
    titleKey: "features.farmTitle",
    descKey: "features.farmDesc",
    longDescKey: "featuresPage.farmLongDesc",
    bulletKeys: [
      "featuresPage.farmBullet1",
      "featuresPage.farmBullet2",
      "featuresPage.farmBullet3",
    ],
    image:
      "https://images.unsplash.com/photo-1574943320210-14b4366647e6?w=800&q=80",
  },
  {
    id: "marketplace",
    icon: ShoppingCart,
    titleKey: "features.marketplaceTitle",
    descKey: "features.marketplaceDesc",
    longDescKey: "featuresPage.marketplaceLongDesc",
    bulletKeys: [
      "featuresPage.marketplaceBullet1",
      "featuresPage.marketplaceBullet2",
      "featuresPage.marketplaceBullet3",
    ],
    image:
      "https://images.unsplash.com/photo-1488459716781-31db71592db9?w=800&q=80",
  },
  {
    id: "assistant",
    icon: Bot,
    titleKey: "features.assistantTitle",
    descKey: "features.assistantDesc",
    longDescKey: "featuresPage.assistantLongDesc",
    bulletKeys: [
      "featuresPage.assistantBullet1",
      "featuresPage.assistantBullet2",
      "featuresPage.assistantBullet3",
    ],
    image:
      "https://images.unsplash.com/photo-1530836369250-59b0921a8222?w=800&q=80",
  },
];

export const featureStats: {
  valueKey: TranslationKey;
  labelKey: TranslationKey;
}[] = [
  { valueKey: "featuresPage.statsFarmers", labelKey: "featuresPage.statsFarmersLabel" },
  {
    valueKey: "featuresPage.statsDetections",
    labelKey: "featuresPage.statsDetectionsLabel",
  },
  {
    valueKey: "featuresPage.statsDistricts",
    labelKey: "featuresPage.statsDistrictsLabel",
  },
];

export const featureBenefits: {
  titleKey: TranslationKey;
  descKey: TranslationKey;
}[] = [
  { titleKey: "featuresPage.benefit1Title", descKey: "featuresPage.benefit1Desc" },
  { titleKey: "featuresPage.benefit2Title", descKey: "featuresPage.benefit2Desc" },
  { titleKey: "featuresPage.benefit3Title", descKey: "featuresPage.benefit3Desc" },
  { titleKey: "featuresPage.benefit4Title", descKey: "featuresPage.benefit4Desc" },
];
