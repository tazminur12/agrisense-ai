import type { TranslationKey } from "@/lib/translations";
import {
  Bot,
  CloudOff,
  CloudSun,
  Microscope,
  ShoppingCart,
  Sprout,
  Tag,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export const featureItems: {
  icon: LucideIcon;
  titleKey: TranslationKey;
  descKey: TranslationKey;
}[] = [
  {
    icon: Microscope,
    titleKey: "features.diseaseTitle",
    descKey: "features.diseaseDesc",
  },
  {
    icon: CloudSun,
    titleKey: "features.weatherTitle",
    descKey: "features.weatherDesc",
  },
  {
    icon: TrendingUp,
    titleKey: "features.cropTitle",
    descKey: "features.cropDesc",
  },
  {
    icon: Sprout,
    titleKey: "features.farmTitle",
    descKey: "features.farmDesc",
  },
  {
    icon: ShoppingCart,
    titleKey: "features.marketplaceTitle",
    descKey: "features.marketplaceDesc",
  },
  {
    icon: Bot,
    titleKey: "features.assistantTitle",
    descKey: "features.assistantDesc",
  },
];

export const problemItems: {
  icon: LucideIcon;
  titleKey: TranslationKey;
  descKey: TranslationKey;
}[] = [
  {
    icon: Microscope,
    titleKey: "problems.lateDetection",
    descKey: "problems.lateDetectionDesc",
  },
  {
    icon: CloudOff,
    titleKey: "problems.noWeather",
    descKey: "problems.noWeatherDesc",
  },
  {
    icon: Tag,
    titleKey: "problems.hardPrices",
    descKey: "problems.hardPricesDesc",
  },
];

export const howItWorksSteps: {
  step: number;
  titleKey: TranslationKey;
  descKey: TranslationKey;
}[] = [
  { step: 1, titleKey: "howItWorks.step1Title", descKey: "howItWorks.step1Desc" },
  { step: 2, titleKey: "howItWorks.step2Title", descKey: "howItWorks.step2Desc" },
  { step: 3, titleKey: "howItWorks.step3Title", descKey: "howItWorks.step3Desc" },
];

export const testimonialItems: {
  quoteKey: TranslationKey;
  nameKey: TranslationKey;
  locationKey: TranslationKey;
  cropKey: TranslationKey;
  initials: string;
}[] = [
  {
    quoteKey: "testimonials.t1Quote",
    nameKey: "testimonials.t1Name",
    locationKey: "testimonials.t1Location",
    cropKey: "testimonials.t1Crop",
    initials: "RM",
  },
  {
    quoteKey: "testimonials.t2Quote",
    nameKey: "testimonials.t2Name",
    locationKey: "testimonials.t2Location",
    cropKey: "testimonials.t2Crop",
    initials: "FB",
  },
  {
    quoteKey: "testimonials.t3Quote",
    nameKey: "testimonials.t3Name",
    locationKey: "testimonials.t3Location",
    cropKey: "testimonials.t3Crop",
    initials: "AK",
  },
];

export const pricingPlans: {
  nameKey: TranslationKey;
  priceKey: TranslationKey;
  descKey: TranslationKey;
  featureKeys: TranslationKey[];
  ctaKey: TranslationKey;
  href: string;
  highlighted?: boolean;
  isCustom?: boolean;
}[] = [
  {
    nameKey: "pricing.freeName",
    priceKey: "pricing.freePrice",
    descKey: "pricing.freeDesc",
    featureKeys: [
      "pricing.freeFeature1",
      "pricing.freeFeature2",
      "pricing.freeFeature3",
    ],
    ctaKey: "pricing.freeCta",
    href: "/register",
  },
  {
    nameKey: "pricing.proName",
    priceKey: "pricing.proPrice",
    descKey: "pricing.proDesc",
    featureKeys: [
      "pricing.proFeature1",
      "pricing.proFeature2",
      "pricing.proFeature3",
    ],
    ctaKey: "pricing.proCta",
    href: "/checkout?plan=pro&billing=monthly",
    highlighted: true,
  },
  {
    nameKey: "pricing.enterpriseName",
    priceKey: "pricing.enterprisePrice",
    descKey: "pricing.enterpriseDesc",
    featureKeys: [
      "pricing.enterpriseFeature1",
      "pricing.enterpriseFeature2",
      "pricing.enterpriseFeature3",
    ],
    ctaKey: "pricing.enterpriseCta",
    href: "/contact",
    isCustom: true,
  },
];
