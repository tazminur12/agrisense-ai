import type { TranslationKey } from "@/lib/translations";
import {
  BarChart3,
  Camera,
  Sparkles,
  Stethoscope,
  UserPlus,
  type LucideIcon,
} from "lucide-react";

export const processStepsDetailed: {
  step: number;
  icon: LucideIcon;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  longDescKey: TranslationKey;
  detailKeys: TranslationKey[];
}[] = [
  {
    step: 1,
    icon: Camera,
    titleKey: "howItWorks.step1Title",
    descKey: "howItWorks.step1Desc",
    longDescKey: "howItWorksPage.step1LongDesc",
    detailKeys: [
      "howItWorksPage.step1Detail1",
      "howItWorksPage.step1Detail2",
      "howItWorksPage.step1Detail3",
    ],
  },
  {
    step: 2,
    icon: Sparkles,
    titleKey: "howItWorks.step2Title",
    descKey: "howItWorks.step2Desc",
    longDescKey: "howItWorksPage.step2LongDesc",
    detailKeys: [
      "howItWorksPage.step2Detail1",
      "howItWorksPage.step2Detail2",
      "howItWorksPage.step2Detail3",
    ],
  },
  {
    step: 3,
    icon: Stethoscope,
    titleKey: "howItWorks.step3Title",
    descKey: "howItWorks.step3Desc",
    longDescKey: "howItWorksPage.step3LongDesc",
    detailKeys: [
      "howItWorksPage.step3Detail1",
      "howItWorksPage.step3Detail2",
      "howItWorksPage.step3Detail3",
    ],
  },
];

export const journeySteps: {
  icon: LucideIcon;
  titleKey: TranslationKey;
  descKey: TranslationKey;
}[] = [
  {
    icon: UserPlus,
    titleKey: "howItWorksPage.journey1Title",
    descKey: "howItWorksPage.journey1Desc",
  },
  {
    icon: BarChart3,
    titleKey: "howItWorksPage.journey2Title",
    descKey: "howItWorksPage.journey2Desc",
  },
  {
    icon: Sparkles,
    titleKey: "howItWorksPage.journey3Title",
    descKey: "howItWorksPage.journey3Desc",
  },
  {
    icon: Stethoscope,
    titleKey: "howItWorksPage.journey4Title",
    descKey: "howItWorksPage.journey4Desc",
  },
];

export const tipKeys: TranslationKey[] = [
  "howItWorksPage.tip1",
  "howItWorksPage.tip2",
  "howItWorksPage.tip3",
  "howItWorksPage.tip4",
];
