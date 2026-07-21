import type { LandUnit, SoilType } from "@/components/farms/farms-data";

export type Season = "kharif1" | "kharif2" | "rabi";

export interface BilingualText {
  bn: string;
  en: string;
}

export interface PlanningLocation {
  id: string;
  upazilaBn: string;
  upazilaEn: string;
  districtBn: string;
  districtEn: string;
}

export interface CostBreakdown {
  seeds: number;
  fertilizer: number;
  labor: number;
  pesticide: number;
  irrigation: number;
}

export interface CropTimeline {
  plantingWeek: number;
  careWeeks: number;
  harvestWeek: number;
}

export interface CropRecommendation {
  id: string;
  cropName: BilingualText;
  icon: string;
  matchScore: number;
  estimatedCost: number;
  expectedYield: { value: number; unit: BilingualText };
  estimatedProfit: number;
  roi: number;
  costBreakdown: CostBreakdown;
  timeline: CropTimeline;
  riskFactors: BilingualText[];
}

export interface CropPlanningInput {
  locationId: string;
  landSize: number;
  landUnit: LandUnit;
  season: Season;
  soilType?: SoilType;
  budget?: number;
  farmId?: string;
}

export interface SavedCropPlan {
  id: string;
  createdAt: string;
  locationId: string;
  landSize: number;
  landUnit: LandUnit;
  season: Season;
  chosenCrop: BilingualText;
  estimatedProfit: number;
  farmId?: string;
  farmName?: string;
}

export const planningLocations: PlanningLocation[] = [
  {
    id: "loc-tangail-kalihati",
    upazilaBn: "কালিহাতী",
    upazilaEn: "Kalihati",
    districtBn: "টাঙ্গাইল",
    districtEn: "Tangail",
  },
  {
    id: "loc-rajshahi-puthia",
    upazilaBn: "পুঠিয়া",
    upazilaEn: "Puthia",
    districtBn: "রাজশাহী",
    districtEn: "Rajshahi",
  },
  {
    id: "loc-cumilla-debidwar",
    upazilaBn: "দেবীদ্বার",
    upazilaEn: "Debidwar",
    districtBn: "কুমিল্লা",
    districtEn: "Cumilla",
  },
  {
    id: "loc-jessore-sharsha",
    upazilaBn: "শার্শা",
    upazilaEn: "Sharsha",
    districtBn: "যশোর",
    districtEn: "Jessore",
  },
  {
    id: "loc-rangpur-pirgachha",
    upazilaBn: "পীরগাছা",
    upazilaEn: "Pirgachha",
    districtBn: "রংপুর",
    districtEn: "Rangpur",
  },
  {
    id: "loc-barishal-babuganj",
    upazilaBn: "বাবুগঞ্জ",
    upazilaEn: "Babuganj",
    districtBn: "বরিশাল",
    districtEn: "Barishal",
  },
];

const baseRecommendations: Omit<CropRecommendation, "estimatedCost" | "estimatedProfit" | "expectedYield">[] = [
  {
    id: "crop-rice",
    cropName: { bn: "ধান (বোরো)", en: "Rice (Boro)" },
    icon: "🌾",
    matchScore: 92,
    roi: 38,
    costBreakdown: {
      seeds: 12000,
      fertilizer: 28000,
      labor: 35000,
      pesticide: 8000,
      irrigation: 15000,
    },
    timeline: { plantingWeek: 48, careWeeks: 14, harvestWeek: 16 },
    riskFactors: [
      { bn: "এই মৌসুমে বৃষ্টির ঝুঁকি আছে", en: "Rain risk this season" },
      { bn: "সেচের খরচ বাড়তে পারে", en: "Irrigation costs may rise" },
    ],
  },
  {
    id: "crop-potato",
    cropName: { bn: "আলু", en: "Potato" },
    icon: "🥔",
    matchScore: 85,
    roi: 42,
    costBreakdown: {
      seeds: 45000,
      fertilizer: 22000,
      labor: 28000,
      pesticide: 6000,
      irrigation: 9000,
    },
    timeline: { plantingWeek: 44, careWeeks: 10, harvestWeek: 12 },
    riskFactors: [
      { bn: "আর্দ্রতা বেশি হলে রোগের ঝুঁকি", en: "Disease risk if humidity is high" },
    ],
  },
  {
    id: "crop-jute",
    cropName: { bn: "পাট", en: "Jute" },
    icon: "🌿",
    matchScore: 78,
    roi: 31,
    costBreakdown: {
      seeds: 8000,
      fertilizer: 12000,
      labor: 22000,
      pesticide: 3000,
      irrigation: 5000,
    },
    timeline: { plantingWeek: 20, careWeeks: 12, harvestWeek: 18 },
    riskFactors: [
      { bn: "বাজার দর ওঠানামা হতে পারে", en: "Market price may fluctuate" },
      { bn: "প্রারম্ভিক বৃষ্টির প্রয়োজন", en: "Needs early-season rainfall" },
    ],
  },
];

function scaleByLand(size: number, unit: LandUnit): number {
  const bighaEquiv =
    unit === "bigha" ? size : unit === "acre" ? size * 1.6 : size * 3.95;
  return Math.max(bighaEquiv, 0.5);
}

export function buildRecommendations(
  input: CropPlanningInput
): CropRecommendation[] {
  const scale = scaleByLand(input.landSize, input.landUnit);
  const seasonBoost =
    input.season === "rabi"
      ? { rice: 1.1, potato: 1.05, jute: 0.7 }
      : input.season === "kharif2"
        ? { rice: 1.15, potato: 0.85, jute: 0.9 }
        : { rice: 0.9, potato: 0.95, jute: 1.2 };

  const yieldUnits: Record<string, BilingualText> = {
    rice: { bn: "মণ/বিঘা", en: "maund/bigha" },
    potato: { bn: "কেজি/বিঘা", en: "kg/bigha" },
    jute: { bn: "মণ/বিঘা", en: "maund/bigha" },
  };

  const baseYields: Record<string, number> = {
    rice: 28,
    potato: 4200,
    jute: 18,
  };

  return baseRecommendations
    .map((base) => {
      const key = base.id.replace("crop-", "") as keyof typeof seasonBoost;
      const breakdown: CostBreakdown = {
        seeds: Math.round(base.costBreakdown.seeds * scale),
        fertilizer: Math.round(base.costBreakdown.fertilizer * scale),
        labor: Math.round(base.costBreakdown.labor * scale),
        pesticide: Math.round(base.costBreakdown.pesticide * scale),
        irrigation: Math.round(base.costBreakdown.irrigation * scale),
      };

      const estimatedCost = Object.values(breakdown).reduce((s, v) => s + v, 0);
      const yieldValue = Math.round(
        baseYields[key] * scale * (seasonBoost[key] ?? 1)
      );
      const revenueMultiplier =
        key === "rice" ? 3200 : key === "potato" ? 28 : 4500;
      const estimatedRevenue = yieldValue * revenueMultiplier;
      const estimatedProfit = estimatedRevenue - estimatedCost;
      const roi = Math.round((estimatedProfit / estimatedCost) * 100);
      const matchScore = Math.min(
        98,
        Math.round(base.matchScore * (seasonBoost[key] ?? 1))
      );

      if (input.budget && estimatedCost > input.budget * 1.15) {
        return null;
      }

      return {
        ...base,
        matchScore,
        costBreakdown: breakdown,
        estimatedCost,
        expectedYield: {
          value: yieldValue,
          unit: yieldUnits[key],
        },
        estimatedProfit,
        roi,
      };
    })
    .filter((r): r is CropRecommendation => r !== null)
    .sort((a, b) => b.matchScore - a.matchScore);
}

export async function simulateCropPlanning(
  input: CropPlanningInput
): Promise<CropRecommendation[]> {
  await new Promise((resolve) => setTimeout(resolve, 2200));
  const results = buildRecommendations(input);
  return results.length > 0 ? results : buildRecommendations({ ...input, budget: undefined });
}

export const mockSavedPlans: SavedCropPlan[] = [
  {
    id: "plan-1",
    createdAt: "2026-05-12T10:30:00.000Z",
    locationId: "loc-tangail-kalihati",
    landSize: 2.5,
    landUnit: "bigha",
    season: "rabi",
    chosenCrop: { bn: "ধান (বোরো)", en: "Rice (Boro)" },
    estimatedProfit: 68500,
  },
  {
    id: "plan-2",
    createdAt: "2026-03-08T14:15:00.000Z",
    locationId: "loc-jessore-sharsha",
    landSize: 1.8,
    landUnit: "bigha",
    season: "kharif1",
    chosenCrop: { bn: "পাট", en: "Jute" },
    estimatedProfit: 42000,
  },
];
