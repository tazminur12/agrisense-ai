import type { TranslationKey } from "@/lib/translations";
import {
  Accessibility,
  HeartHandshake,
  Shield,
  Sprout,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";

export const aboutStats: {
  icon: LucideIcon;
  valueKey: TranslationKey;
  labelKey: TranslationKey;
}[] = [
  {
    icon: Users,
    valueKey: "aboutPage.statFarmersValue",
    labelKey: "aboutPage.statFarmersLabel",
  },
  {
    icon: Sprout,
    valueKey: "aboutPage.statFarmsValue",
    labelKey: "aboutPage.statFarmsLabel",
  },
  {
    icon: Target,
    valueKey: "aboutPage.statDetectionsValue",
    labelKey: "aboutPage.statDetectionsLabel",
  },
];

export const aboutMilestones: {
  yearKey: TranslationKey;
  titleKey: TranslationKey;
  descKey: TranslationKey;
}[] = [
  {
    yearKey: "aboutPage.milestone1Year",
    titleKey: "aboutPage.milestone1Title",
    descKey: "aboutPage.milestone1Desc",
  },
  {
    yearKey: "aboutPage.milestone2Year",
    titleKey: "aboutPage.milestone2Title",
    descKey: "aboutPage.milestone2Desc",
  },
  {
    yearKey: "aboutPage.milestone3Year",
    titleKey: "aboutPage.milestone3Title",
    descKey: "aboutPage.milestone3Desc",
  },
];

export const aboutValues: {
  icon: LucideIcon;
  titleKey: TranslationKey;
  descKey: TranslationKey;
}[] = [
  {
    icon: Sprout,
    titleKey: "aboutPage.value1Title",
    descKey: "aboutPage.value1Desc",
  },
  {
    icon: Shield,
    titleKey: "aboutPage.value2Title",
    descKey: "aboutPage.value2Desc",
  },
  {
    icon: Accessibility,
    titleKey: "aboutPage.value3Title",
    descKey: "aboutPage.value3Desc",
  },
  {
    icon: HeartHandshake,
    titleKey: "aboutPage.value4Title",
    descKey: "aboutPage.value4Desc",
  },
];

export const aboutTeam: {
  nameKey: TranslationKey;
  roleKey: TranslationKey;
  initials: string;
  image?: string;
}[] = [
  {
    nameKey: "aboutPage.team1Name",
    roleKey: "aboutPage.team1Role",
    initials: "TRT",
    image: "/team/tanim.jpeg",
  },
  {
    nameKey: "aboutPage.team2Name",
    roleKey: "aboutPage.team2Role",
    initials: "MHS",
  },
  {
    nameKey: "aboutPage.team3Name",
    roleKey: "aboutPage.team3Role",
    initials: "SAH",
  },
];

export const aboutTrustPills: TranslationKey[] = [
  "aboutPage.trustPill1",
  "aboutPage.trustPill2",
  "aboutPage.trustPill3",
];
