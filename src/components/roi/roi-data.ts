import type { TranslationKey } from "@/lib/translations";

export type RoiCropOption = {
  id: string;
  nameKey: TranslationKey;
  yieldPerBigha: number;
  pricePerKg: number;
  defaultLossPercent: number;
};

export type RoiPlanOption = {
  id: string;
  nameKey: TranslationKey;
  monthlyBdt: number;
};

export const roiCrops: RoiCropOption[] = [
  { id: "tomato", nameKey: "roiPage.cropTomato", yieldPerBigha: 1200, pricePerKg: 45, defaultLossPercent: 18 },
  { id: "potato", nameKey: "roiPage.cropPotato", yieldPerBigha: 1800, pricePerKg: 28, defaultLossPercent: 15 },
  { id: "corn", nameKey: "roiPage.cropCorn", yieldPerBigha: 900, pricePerKg: 32, defaultLossPercent: 12 },
  { id: "rice", nameKey: "roiPage.cropRice", yieldPerBigha: 700, pricePerKg: 38, defaultLossPercent: 14 },
];

export const roiPlans: RoiPlanOption[] = [
  { id: "free", nameKey: "roiPage.planFree", monthlyBdt: 0 },
  { id: "pro", nameKey: "roiPage.planPro", monthlyBdt: 499 },
  { id: "enterprise", nameKey: "roiPage.planEnterprise", monthlyBdt: 2499 },
];

export function calculateRoi({
  farmBigha,
  crop,
  lossPercent,
  planMonthlyBdt,
}: {
  farmBigha: number;
  crop: RoiCropOption;
  lossPercent: number;
  planMonthlyBdt: number;
}) {
  const annualCropValue = farmBigha * crop.yieldPerBigha * crop.pricePerKg;
  const diseaseSavings = annualCropValue * (lossPercent / 100) * 0.65;
  const weatherSavings = farmBigha * 1800;
  const marketPremium = annualCropValue * 0.04;
  const totalSavings = diseaseSavings + weatherSavings + marketPremium;
  const annualCost = planMonthlyBdt * 12;
  const netBenefit = totalSavings - annualCost;
  const roiPercent = annualCost > 0 ? (netBenefit / annualCost) * 100 : 0;
  const paybackMonths =
    totalSavings > 0 && annualCost > 0
      ? Math.ceil(annualCost / (totalSavings / 12))
      : 0;

  return {
    annualCropValue,
    diseaseSavings,
    weatherSavings,
    marketPremium,
    totalSavings,
    annualCost,
    netBenefit,
    roiPercent,
    paybackMonths,
  };
}
