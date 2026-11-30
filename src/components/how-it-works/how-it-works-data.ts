import type { TranslationKey } from "@/lib/translations";
import {
  BarChart3,
  Camera,
  Clock,
  ScanLine,
  Sparkles,
  Sprout,
  Stethoscope,
  UserPlus,
  type LucideIcon,
} from "lucide-react";

export type StepAccent = "leaf" | "sun" | "canopy";

export const stepAccentStyles: Record<
  StepAccent,
  {
    icon: string;
    badge: string;
    glow: string;
    border: string;
    line: string;
  }
> = {
  leaf: {
    icon: "bg-krishi-leaf/12 text-krishi-leaf group-hover:bg-krishi-leaf group-hover:text-white",
    badge: "border-krishi-leaf/25 bg-krishi-leaf/10 text-krishi-leaf",
    glow: "from-krishi-leaf/15 to-transparent",
    border: "hover:border-krishi-leaf/35",
    line: "bg-krishi-leaf",
  },
  sun: {
    icon: "bg-krishi-sun/15 text-krishi-soil group-hover:bg-krishi-sun group-hover:text-krishi-ink",
    badge: "border-krishi-sun/30 bg-krishi-sun/12 text-krishi-soil dark:text-krishi-sun",
    glow: "from-krishi-sun/20 to-transparent",
    border: "hover:border-krishi-sun/35",
    line: "bg-krishi-sun",
  },
  canopy: {
    icon: "bg-krishi-canopy/10 text-krishi-canopy group-hover:bg-krishi-canopy group-hover:text-white",
    badge: "border-krishi-canopy/25 bg-krishi-canopy/8 text-krishi-canopy dark:text-krishi-sprout",
    glow: "from-krishi-canopy/15 to-transparent",
    border: "hover:border-krishi-canopy/30",
    line: "bg-krishi-canopy",
  },
};

export const processStepsDetailed: {
  step: string;
  icon: LucideIcon;
  accent: StepAccent;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  longDescKey: TranslationKey;
  detailKeys: TranslationKey[];
  highlightKey: TranslationKey;
  route: string;
  image: string;
}[] = [
  {
    step: "01",
    icon: Camera,
    accent: "leaf",
    titleKey: "howItWorks.step1Title",
    descKey: "howItWorks.step1Desc",
    longDescKey: "howItWorksPage.step1LongDesc",
    detailKeys: [
      "howItWorksPage.step1Detail1",
      "howItWorksPage.step1Detail2",
      "howItWorksPage.step1Detail3",
    ],
    highlightKey: "howItWorksPage.step1Highlight",
    route: "/disease-detection",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=80",
  },
  {
    step: "02",
    icon: Sparkles,
    accent: "sun",
    titleKey: "howItWorks.step2Title",
    descKey: "howItWorks.step2Desc",
    longDescKey: "howItWorksPage.step2LongDesc",
    detailKeys: [
      "howItWorksPage.step2Detail1",
      "howItWorksPage.step2Detail2",
      "howItWorksPage.step2Detail3",
    ],
    highlightKey: "howItWorksPage.step2Highlight",
    route: "/disease-detection",
    image:
      "https://images.unsplash.com/photo-1530836369250-59b0921a8222?w=900&q=80",
  },
  {
    step: "03",
    icon: Stethoscope,
    accent: "canopy",
    titleKey: "howItWorks.step3Title",
    descKey: "howItWorks.step3Desc",
    longDescKey: "howItWorksPage.step3LongDesc",
    detailKeys: [
      "howItWorksPage.step3Detail1",
      "howItWorksPage.step3Detail2",
      "howItWorksPage.step3Detail3",
    ],
    highlightKey: "howItWorksPage.step3Highlight",
    route: "/disease-detection",
    image:
      "https://images.unsplash.com/photo-1574943320210-14b4366647e6?w=900&q=80",
  },
];

export const quickStats: {
  icon: LucideIcon;
  valueKey: TranslationKey;
  labelKey: TranslationKey;
}[] = [
  {
    icon: ScanLine,
    valueKey: "howItWorksPage.statSteps",
    labelKey: "howItWorksPage.statStepsLabel",
  },
  {
    icon: Clock,
    valueKey: "howItWorksPage.statTime",
    labelKey: "howItWorksPage.statTimeLabel",
  },
  {
    icon: Sprout,
    valueKey: "howItWorksPage.statAccuracy",
    labelKey: "howItWorksPage.statAccuracyLabel",
  },
];

export const journeySteps: {
  step: string;
  icon: LucideIcon;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  durationKey: TranslationKey;
}[] = [
  {
    step: "01",
    icon: UserPlus,
    titleKey: "howItWorksPage.journey1Title",
    descKey: "howItWorksPage.journey1Desc",
    durationKey: "howItWorksPage.journey1Duration",
  },
  {
    step: "02",
    icon: Sprout,
    titleKey: "howItWorksPage.journey2Title",
    descKey: "howItWorksPage.journey2Desc",
    durationKey: "howItWorksPage.journey2Duration",
  },
  {
    step: "03",
    icon: Sparkles,
    titleKey: "howItWorksPage.journey3Title",
    descKey: "howItWorksPage.journey3Desc",
    durationKey: "howItWorksPage.journey3Duration",
  },
  {
    step: "04",
    icon: BarChart3,
    titleKey: "howItWorksPage.journey4Title",
    descKey: "howItWorksPage.journey4Desc",
    durationKey: "howItWorksPage.journey4Duration",
  },
];

export const demoFlowSteps: {
  id: string;
  icon: LucideIcon;
  titleKey: TranslationKey;
  descKey: TranslationKey;
}[] = [
  {
    id: "capture",
    icon: Camera,
    titleKey: "howItWorksPage.demoStep1Title",
    descKey: "howItWorksPage.demoStep1Desc",
  },
  {
    id: "analyze",
    icon: Sparkles,
    titleKey: "howItWorksPage.demoStep2Title",
    descKey: "howItWorksPage.demoStep2Desc",
  },
  {
    id: "result",
    icon: Stethoscope,
    titleKey: "howItWorksPage.demoStep3Title",
    descKey: "howItWorksPage.demoStep3Desc",
  },
];

export const tipKeys: TranslationKey[] = [
  "howItWorksPage.tip1",
  "howItWorksPage.tip2",
  "howItWorksPage.tip3",
  "howItWorksPage.tip4",
];
