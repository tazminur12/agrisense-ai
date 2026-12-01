import {
  Building2,
  CreditCard,
  Headphones,
  Leaf,
  Shield,
  Smartphone,
  Sprout,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { TranslationKey } from "@/lib/translations";

export type BillingPeriod = "monthly" | "yearly";

export const PRO_MONTHLY_PRICE = 999;
export const PRO_YEARLY_PRICE = PRO_MONTHLY_PRICE * 10;

export const pricingStats: {
  icon: LucideIcon;
  valueKey: TranslationKey;
  labelKey: TranslationKey;
}[] = [
  {
    icon: Users,
    valueKey: "pricingPage.stat1Value",
    labelKey: "pricingPage.stat1Label",
  },
  {
    icon: Leaf,
    valueKey: "pricingPage.stat2Value",
    labelKey: "pricingPage.stat2Label",
  },
  {
    icon: Headphones,
    valueKey: "pricingPage.stat3Value",
    labelKey: "pricingPage.stat3Label",
  },
];

export const trustPills: {
  icon: LucideIcon;
  key: TranslationKey;
}[] = [
  { icon: Shield, key: "pricingPage.trustNoFees" },
  { icon: CreditCard, key: "pricingPage.trustSecure" },
  { icon: Smartphone, key: "pricingPage.trustCancel" },
];

export const paymentMethods: TranslationKey[] = [
  "pricingPage.paymentBkash",
  "pricingPage.paymentNagad",
  "pricingPage.paymentCard",
];

export const pricingCardPlans = [
  {
    id: "free" as const,
    icon: Sprout,
    nameKey: "pricingPage.freeName" as TranslationKey,
    descKey: "pricingPage.freeDesc" as TranslationKey,
    featureKeys: [
      "pricingPage.freeFeature1",
      "pricingPage.freeFeature2",
      "pricingPage.freeFeature3",
      "pricingPage.freeFeature4",
    ] as TranslationKey[],
    ctaKey: "pricingPage.freeCta" as TranslationKey,
    href: "/register",
    variant: "outline" as const,
    highlighted: false,
    isEnterprise: false,
  },
  {
    id: "pro" as const,
    icon: Zap,
    nameKey: "pricingPage.proName" as TranslationKey,
    descKey: "pricingPage.proDesc" as TranslationKey,
    featureKeys: [
      "pricingPage.proFeature1",
      "pricingPage.proFeature2",
      "pricingPage.proFeature3",
      "pricingPage.proFeature4",
    ] as TranslationKey[],
    ctaKey: "pricingPage.proCta" as TranslationKey,
    href: "/checkout?plan=pro&billing=monthly",
    variant: "default" as const,
    highlighted: true,
    isEnterprise: false,
  },
  {
    id: "enterprise" as const,
    icon: Building2,
    nameKey: "pricingPage.enterpriseName" as TranslationKey,
    descKey: "pricingPage.enterpriseDesc" as TranslationKey,
    featureKeys: [
      "pricingPage.enterpriseFeature1",
      "pricingPage.enterpriseFeature2",
      "pricingPage.enterpriseFeature3",
      "pricingPage.enterpriseFeature4",
    ] as TranslationKey[],
    ctaKey: "pricingPage.enterpriseCta" as TranslationKey,
    href: "/contact",
    variant: "outline" as const,
    highlighted: false,
    isEnterprise: true,
  },
];

export type ComparisonCell =
  | { type: "check" }
  | { type: "cross" }
  | { type: "text"; key: TranslationKey };

export const comparisonRows: {
  featureKey: TranslationKey;
  free: ComparisonCell;
  pro: ComparisonCell;
  enterprise: ComparisonCell;
}[] = [
  {
    featureKey: "pricingPage.rowFarms",
    free: { type: "text", key: "pricingPage.cellOneFarm" },
    pro: { type: "text", key: "pricingPage.cellUnlimited" },
    enterprise: { type: "text", key: "pricingPage.cellUnlimited" },
  },
  {
    featureKey: "pricingPage.rowBasicWeather",
    free: { type: "check" },
    pro: { type: "check" },
    enterprise: { type: "check" },
  },
  {
    featureKey: "pricingPage.rowAdvancedWeather",
    free: { type: "cross" },
    pro: { type: "check" },
    enterprise: { type: "check" },
  },
  {
    featureKey: "pricingPage.rowBasicAi",
    free: { type: "text", key: "pricingPage.cellLimited" },
    pro: { type: "check" },
    enterprise: { type: "check" },
  },
  {
    featureKey: "pricingPage.rowAiAssistant",
    free: { type: "cross" },
    pro: { type: "check" },
    enterprise: { type: "check" },
  },
  {
    featureKey: "pricingPage.rowDiseaseDetection",
    free: { type: "text", key: "pricingPage.cellFivePerMonth" },
    pro: { type: "text", key: "pricingPage.cellUnlimited" },
    enterprise: { type: "text", key: "pricingPage.cellUnlimited" },
  },
  {
    featureKey: "pricingPage.rowAnalytics",
    free: { type: "cross" },
    pro: { type: "check" },
    enterprise: { type: "check" },
  },
  {
    featureKey: "pricingPage.rowProfit",
    free: { type: "cross" },
    pro: { type: "check" },
    enterprise: { type: "check" },
  },
  {
    featureKey: "pricingPage.rowMarketplace",
    free: { type: "cross" },
    pro: { type: "check" },
    enterprise: { type: "check" },
  },
  {
    featureKey: "pricingPage.rowMultiUser",
    free: { type: "cross" },
    pro: { type: "cross" },
    enterprise: { type: "check" },
  },
  {
    featureKey: "pricingPage.rowReports",
    free: { type: "cross" },
    pro: { type: "cross" },
    enterprise: { type: "check" },
  },
  {
    featureKey: "pricingPage.rowSupport",
    free: { type: "cross" },
    pro: { type: "cross" },
    enterprise: { type: "check" },
  },
  {
    featureKey: "pricingPage.rowApi",
    free: { type: "cross" },
    pro: { type: "cross" },
    enterprise: { type: "check" },
  },
];

export const faqItems: { questionKey: TranslationKey; answerKey: TranslationKey }[] = [
  { questionKey: "pricingPage.faq1Q", answerKey: "pricingPage.faq1A" },
  { questionKey: "pricingPage.faq2Q", answerKey: "pricingPage.faq2A" },
  { questionKey: "pricingPage.faq3Q", answerKey: "pricingPage.faq3A" },
  { questionKey: "pricingPage.faq4Q", answerKey: "pricingPage.faq4A" },
  { questionKey: "pricingPage.faq5Q", answerKey: "pricingPage.faq5A" },
  { questionKey: "pricingPage.faq6Q", answerKey: "pricingPage.faq6A" },
];

export type ComparePlanId = "free" | "pro" | "enterprise";

export const comparePlanOptions: {
  id: ComparePlanId;
  nameKey: TranslationKey;
  accent?: boolean;
}[] = [
  { id: "free", nameKey: "pricingPage.compareFree" },
  { id: "pro", nameKey: "pricingPage.comparePro", accent: true },
  { id: "enterprise", nameKey: "pricingPage.compareEnterprise" },
];
