import type { TranslationKey } from "@/lib/translations";
import {
  Bot,
  CloudSun,
  Globe,
  Layers,
  Microscope,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Sprout,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export type FeatureAccent =
  | "canopy"
  | "leaf"
  | "sun"
  | "sprout"
  | "soil"
  | "danger";

export const featureAccentStyles: Record<
  FeatureAccent,
  {
    icon: string;
    badge: string;
    glow: string;
    border: string;
    bullet: string;
  }
> = {
  danger: {
    icon: "bg-krishi-danger/10 text-krishi-danger group-hover:bg-krishi-danger group-hover:text-white",
    badge: "border-krishi-danger/25 bg-krishi-danger/8 text-krishi-danger",
    glow: "from-krishi-danger/15 to-transparent",
    border: "hover:border-krishi-danger/30",
    bullet: "text-krishi-danger",
  },
  sun: {
    icon: "bg-krishi-sun/15 text-krishi-soil group-hover:bg-krishi-sun group-hover:text-krishi-ink",
    badge: "border-krishi-sun/30 bg-krishi-sun/12 text-krishi-soil dark:text-krishi-sun",
    glow: "from-krishi-sun/20 to-transparent",
    border: "hover:border-krishi-sun/35",
    bullet: "text-krishi-sun",
  },
  leaf: {
    icon: "bg-krishi-leaf/12 text-krishi-leaf group-hover:bg-krishi-leaf group-hover:text-white",
    badge: "border-krishi-leaf/25 bg-krishi-leaf/10 text-krishi-leaf",
    glow: "from-krishi-leaf/15 to-transparent",
    border: "hover:border-krishi-leaf/35",
    bullet: "text-krishi-leaf",
  },
  canopy: {
    icon: "bg-krishi-canopy/10 text-krishi-canopy group-hover:bg-krishi-canopy group-hover:text-white",
    badge: "border-krishi-canopy/25 bg-krishi-canopy/8 text-krishi-canopy dark:text-krishi-sprout",
    glow: "from-krishi-canopy/15 to-transparent",
    border: "hover:border-krishi-canopy/30",
    bullet: "text-krishi-canopy dark:text-krishi-sprout",
  },
  soil: {
    icon: "bg-krishi-soil/12 text-krishi-soil group-hover:bg-krishi-soil group-hover:text-white",
    badge: "border-krishi-soil/25 bg-krishi-soil/10 text-krishi-soil",
    glow: "from-krishi-soil/15 to-transparent",
    border: "hover:border-krishi-soil/30",
    bullet: "text-krishi-soil",
  },
  sprout: {
    icon: "bg-krishi-sprout/20 text-krishi-leaf group-hover:bg-krishi-sprout group-hover:text-krishi-ink",
    badge: "border-krishi-sprout/30 bg-krishi-sprout/12 text-krishi-leaf",
    glow: "from-krishi-sprout/20 to-transparent",
    border: "hover:border-krishi-sprout/35",
    bullet: "text-krishi-leaf dark:text-krishi-sprout",
  },
};

export const detailedFeatures: {
  id: string;
  step: string;
  icon: LucideIcon;
  accent: FeatureAccent;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  longDescKey: TranslationKey;
  bulletKeys: TranslationKey[];
  image: string;
  route: string;
  navLabelKey: TranslationKey;
  highlightKey: TranslationKey;
}[] = [
  {
    id: "disease",
    step: "01",
    icon: Microscope,
    accent: "danger",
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
    route: "/disease-detection",
    navLabelKey: "featuresPage.navDisease",
    highlightKey: "featuresPage.diseaseHighlight",
  },
  {
    id: "weather",
    step: "02",
    icon: CloudSun,
    accent: "sun",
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
    route: "/weather",
    navLabelKey: "featuresPage.navWeather",
    highlightKey: "featuresPage.weatherHighlight",
  },
  {
    id: "crop",
    step: "03",
    icon: TrendingUp,
    accent: "leaf",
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
    route: "/crop-planning",
    navLabelKey: "featuresPage.navCrop",
    highlightKey: "featuresPage.cropHighlight",
  },
  {
    id: "farm",
    step: "04",
    icon: Sprout,
    accent: "canopy",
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
    route: "/farms",
    navLabelKey: "featuresPage.navFarm",
    highlightKey: "featuresPage.farmHighlight",
  },
  {
    id: "marketplace",
    step: "05",
    icon: ShoppingCart,
    accent: "soil",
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
    route: "/marketplace",
    navLabelKey: "featuresPage.navMarketplace",
    highlightKey: "featuresPage.marketplaceHighlight",
  },
  {
    id: "assistant",
    step: "06",
    icon: Bot,
    accent: "sprout",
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
    route: "/ai-assistant",
    navLabelKey: "featuresPage.navAssistant",
    highlightKey: "featuresPage.assistantHighlight",
  },
];

export const featureStats: {
  icon: LucideIcon;
  valueKey: TranslationKey;
  labelKey: TranslationKey;
}[] = [
  {
    icon: Sprout,
    valueKey: "featuresPage.statsFarmers",
    labelKey: "featuresPage.statsFarmersLabel",
  },
  {
    icon: Microscope,
    valueKey: "featuresPage.statsDetections",
    labelKey: "featuresPage.statsDetectionsLabel",
  },
  {
    icon: Globe,
    valueKey: "featuresPage.statsDistricts",
    labelKey: "featuresPage.statsDistrictsLabel",
  },
];

export const featureBenefits: {
  icon: LucideIcon;
  titleKey: TranslationKey;
  descKey: TranslationKey;
}[] = [
  {
    icon: Smartphone,
    titleKey: "featuresPage.benefit1Title",
    descKey: "featuresPage.benefit1Desc",
  },
  {
    icon: Layers,
    titleKey: "featuresPage.benefit2Title",
    descKey: "featuresPage.benefit2Desc",
  },
  {
    icon: Sparkles,
    titleKey: "featuresPage.benefit3Title",
    descKey: "featuresPage.benefit3Desc",
  },
  {
    icon: Globe,
    titleKey: "featuresPage.benefit4Title",
    descKey: "featuresPage.benefit4Desc",
  },
];

export const comparisonItems: {
  withoutKey: TranslationKey;
  withKey: TranslationKey;
}[] = [
  {
    withoutKey: "featuresPage.compare1Without",
    withKey: "featuresPage.compare1With",
  },
  {
    withoutKey: "featuresPage.compare2Without",
    withKey: "featuresPage.compare2With",
  },
  {
    withoutKey: "featuresPage.compare3Without",
    withKey: "featuresPage.compare3With",
  },
];
