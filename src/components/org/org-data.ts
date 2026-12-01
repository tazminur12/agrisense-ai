import { initialFarms, type Farm } from "@/components/farms/farms-data";

export type OrgType = "ngo" | "cooperative" | "company";
export type OrgFarmStatus = "active" | "at_risk" | "inactive";

export interface OrgProfile {
  id: string;
  role: "ngo" | "cooperative" | "company";
  type: OrgType;
  nameBn: string;
  nameEn: string;
  contactName: string;
  email: string;
  phone: string;
  regionBn: string;
  regionEn: string;
  memberFarmCount: number;
}

export interface OrgFarmMember {
  farmId: string;
  ownerNameBn: string;
  ownerNameEn: string;
  unionBn: string;
  unionEn: string;
  status: OrgFarmStatus;
  memberSince: string;
}

export interface OrgFarmReportRow {
  farmId: string;
  farmName: string;
  ownerName: string;
  location: string;
  union: string;
  crop: string;
  landSize: number;
  landUnit: string;
  status: OrgFarmStatus;
  expensesBdt: number;
  harvestKg: number;
  diseaseCount: number;
  workersActive: number;
}

export interface OrgPortfolioAggregates {
  farmCount: number;
  totalLandBighaApprox: number;
  totalExpensesBdt: number;
  totalHarvestKg: number;
  totalDiseaseReports: number;
  activeWorkers: number;
  atRiskFarms: number;
  expensesByCategory: Array<{ category: string; amount: number }>;
  harvestByCrop: Array<{ crop: string; kg: number }>;
}

export const mockOrgProfile: OrgProfile = {
  id: "org-1",
  role: "cooperative",
  type: "cooperative",
  nameBn: "সবুজ মাঠ কৃষক সমবায় সমিতি",
  nameEn: "Green Field Farmers Cooperative",
  contactName: "নাজমা আক্তার",
  email: "coop@agrisense.ai",
  phone: "01711002233",
  regionBn: "টাঙ্গাইল ও রাজশাহী",
  regionEn: "Tangail & Rajshahi",
  memberFarmCount: 3,
};

export const mockOrgFarmMembers: OrgFarmMember[] = [
  {
    farmId: "farm-1",
    ownerNameBn: "রহিম উদ্দিন",
    ownerNameEn: "Rahim Uddin",
    unionBn: "কালিহাতী",
    unionEn: "Kalihati",
    status: "active",
    memberSince: "2024-03-12",
  },
  {
    farmId: "farm-2",
    ownerNameBn: "ফাতেমা বেগম",
    ownerNameEn: "Fatema Begum",
    unionBn: "পুঠিয়া",
    unionEn: "Puthia",
    status: "at_risk",
    memberSince: "2024-06-01",
  },
  {
    farmId: "farm-3",
    ownerNameBn: "আব্দুল করিম",
    ownerNameEn: "Abdul Karim",
    unionBn: "মধুপুর",
    unionEn: "Madhupur",
    status: "active",
    memberSince: "2025-01-18",
  },
];

function harvestToKg(quantity: number, unit: string): number {
  if (unit === "kg") return quantity;
  if (unit === "mon") return quantity * 37.32;
  if (unit === "ton") return quantity * 1000;
  return quantity;
}

function landToBighaApprox(size: number, unit: string): number {
  if (unit === "bigha") return size;
  if (unit === "acre") return size * 3;
  if (unit === "hectare") return size * 7.5;
  return size;
}

export function getOrgFarms(): Farm[] {
  const ids = new Set(mockOrgFarmMembers.map((m) => m.farmId));
  return initialFarms.filter((farm) => ids.has(farm.id));
}

export function buildOrgFarmReportRows(lang: "bn" | "en"): OrgFarmReportRow[] {
  const farms = getOrgFarms();
  return mockOrgFarmMembers.map((member) => {
    const farm = farms.find((f) => f.id === member.farmId);
    if (!farm) {
      return {
        farmId: member.farmId,
        farmName: member.farmId,
        ownerName: lang === "bn" ? member.ownerNameBn : member.ownerNameEn,
        location: "—",
        union: lang === "bn" ? member.unionBn : member.unionEn,
        crop: "—",
        landSize: 0,
        landUnit: "bigha",
        status: member.status,
        expensesBdt: 0,
        harvestKg: 0,
        diseaseCount: 0,
        workersActive: 0,
      };
    }

    return {
      farmId: farm.id,
      farmName: farm.name,
      ownerName: lang === "bn" ? member.ownerNameBn : member.ownerNameEn,
      location: farm.location,
      union: lang === "bn" ? member.unionBn : member.unionEn,
      crop: lang === "bn" ? farm.currentCropBn : farm.currentCropEn,
      landSize: farm.landSize,
      landUnit: farm.landUnit,
      status: member.status,
      expensesBdt: farm.expenses.reduce((sum, e) => sum + e.amount, 0),
      harvestKg: farm.harvests.reduce(
        (sum, h) => sum + harvestToKg(h.quantity, h.unit),
        0
      ),
      diseaseCount: farm.diseaseReports.length,
      workersActive: farm.workers.filter((w) => w.status === "active").length,
    };
  });
}

export function buildOrgAggregates(lang: "bn" | "en"): OrgPortfolioAggregates {
  const rows = buildOrgFarmReportRows(lang);
  const farms = getOrgFarms();

  const expenseMap = new Map<string, number>();
  const harvestMap = new Map<string, number>();

  for (const farm of farms) {
    for (const expense of farm.expenses) {
      expenseMap.set(
        expense.category,
        (expenseMap.get(expense.category) ?? 0) + expense.amount
      );
    }
    for (const harvest of farm.harvests) {
      const crop = lang === "bn" ? harvest.cropBn : harvest.cropEn;
      harvestMap.set(
        crop,
        (harvestMap.get(crop) ?? 0) + harvestToKg(harvest.quantity, harvest.unit)
      );
    }
  }

  return {
    farmCount: rows.length,
    totalLandBighaApprox: farms.reduce(
      (sum, f) => sum + landToBighaApprox(f.landSize, f.landUnit),
      0
    ),
    totalExpensesBdt: rows.reduce((sum, r) => sum + r.expensesBdt, 0),
    totalHarvestKg: rows.reduce((sum, r) => sum + r.harvestKg, 0),
    totalDiseaseReports: rows.reduce((sum, r) => sum + r.diseaseCount, 0),
    activeWorkers: rows.reduce((sum, r) => sum + r.workersActive, 0),
    atRiskFarms: rows.filter((r) => r.status === "at_risk").length,
    expensesByCategory: Array.from(expenseMap.entries()).map(
      ([category, amount]) => ({ category, amount })
    ),
    harvestByCrop: Array.from(harvestMap.entries()).map(([crop, kg]) => ({
      crop,
      kg,
    })),
  };
}
