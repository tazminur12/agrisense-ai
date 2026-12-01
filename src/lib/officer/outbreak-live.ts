import {
  getOutbreakIntensityLevel,
  outbreakHeatmapDiseases,
  type OutbreakHeatmapDisease,
  type OutbreakHeatmapRow,
  type OutbreakIntensityLevel,
} from "@/components/officer/officer-data";

export type OutbreakWindowDays = 7 | 30 | 90;

export interface DistrictOutbreakCell {
  districtCode: string;
  nameBn: string;
  nameEn: string;
  /** Approximate map layout in 400×280 viewBox */
  map: { x: number; y: number; w: number; h: number };
  intensity: number;
  reportCount: number;
  topDiseaseKey: string;
  trend: "up" | "down" | "flat";
  isOfficerFocus?: boolean;
}

export interface OutbreakLiveSnapshot {
  asOf: string;
  windowDays: OutbreakWindowDays;
  diseaseKey: string | "all";
  districts: DistrictOutbreakCell[];
  unionRows: OutbreakHeatmapRow[];
  diseases: OutbreakHeatmapDisease[];
  totals: {
    activeDistricts: number;
    highAlertDistricts: number;
    totalReports: number;
    peakDistrictCode: string;
    peakIntensity: number;
  };
}

const BASE_DISTRICTS: Array<{
  districtCode: string;
  nameBn: string;
  nameEn: string;
  map: { x: number; y: number; w: number; h: number };
  baseIntensity: number;
  baseReports: number;
  topDiseaseKey: string;
  trend: "up" | "down" | "flat";
  isOfficerFocus?: boolean;
}> = [
  {
    districtCode: "kushtia",
    nameBn: "কুষ্টিয়া",
    nameEn: "Kushtia",
    map: { x: 150, y: 28, w: 88, h: 52 },
    baseIntensity: 86,
    baseReports: 42,
    topDiseaseKey: "blast",
    trend: "up",
    isOfficerFocus: true,
  },
  {
    districtCode: "meherpur",
    nameBn: "মেহেরপুর",
    nameEn: "Meherpur",
    map: { x: 54, y: 48, w: 78, h: 48 },
    baseIntensity: 48,
    baseReports: 18,
    topDiseaseKey: "blast",
    trend: "flat",
  },
  {
    districtCode: "chuadanga",
    nameBn: "চুয়াডাঙ্গা",
    nameEn: "Chuadanga",
    map: { x: 48, y: 108, w: 86, h: 50 },
    baseIntensity: 61,
    baseReports: 24,
    topDiseaseKey: "bacterial",
    trend: "up",
  },
  {
    districtCode: "jhenaidah",
    nameBn: "ঝিনাইদহ",
    nameEn: "Jhenaidah",
    map: { x: 148, y: 92, w: 92, h: 54 },
    baseIntensity: 54,
    baseReports: 21,
    topDiseaseKey: "early_blight",
    trend: "down",
  },
  {
    districtCode: "magura",
    nameBn: "মাগুরা",
    nameEn: "Magura",
    map: { x: 256, y: 96, w: 78, h: 48 },
    baseIntensity: 33,
    baseReports: 11,
    topDiseaseKey: "leaf_blight",
    trend: "flat",
  },
  {
    districtCode: "jashore",
    nameBn: "যশোর",
    nameEn: "Jashore",
    map: { x: 132, y: 160, w: 100, h: 52 },
    baseIntensity: 41,
    baseReports: 16,
    topDiseaseKey: "blast",
    trend: "up",
  },
  {
    districtCode: "narail",
    nameBn: "নড়াইল",
    nameEn: "Narail",
    map: { x: 250, y: 158, w: 78, h: 46 },
    baseIntensity: 27,
    baseReports: 9,
    topDiseaseKey: "early_blight",
    trend: "down",
  },
  {
    districtCode: "khulna",
    nameBn: "খুলনা",
    nameEn: "Khulna",
    map: { x: 168, y: 222, w: 96, h: 46 },
    baseIntensity: 22,
    baseReports: 8,
    topDiseaseKey: "bacterial",
    trend: "flat",
  },
  {
    districtCode: "satkhira",
    nameBn: "সাতক্ষীরা",
    nameEn: "Satkhira",
    map: { x: 58, y: 214, w: 92, h: 48 },
    baseIntensity: 19,
    baseReports: 6,
    topDiseaseKey: "leaf_blight",
    trend: "flat",
  },
  {
    districtCode: "bagerhat",
    nameBn: "বাগেরহাট",
    nameEn: "Bagerhat",
    map: { x: 280, y: 218, w: 86, h: 46 },
    baseIntensity: 15,
    baseReports: 5,
    topDiseaseKey: "blast",
    trend: "down",
  },
];

const UNION_BASE: OutbreakHeatmapRow[] = [
  {
    unionValue: "barkhada",
    unionBn: "বারখাদা ইউনিয়ন",
    unionEn: "Barkhada Union",
    intensities: [88, 22, 18, 12],
  },
  {
    unionValue: "haripur",
    unionBn: "হারিপুর ইউনিয়ন",
    unionEn: "Haripur Union",
    intensities: [35, 58, 28, 20],
  },
  {
    unionValue: "mirpur",
    unionBn: "মিরপুর ইউনিয়ন",
    unionEn: "Mirpur Union",
    intensities: [18, 14, 42, 24],
  },
  {
    unionValue: "alamdanga",
    unionBn: "আলমডাঙ্গা ইউনিয়ন",
    unionEn: "Alamdanga Union",
    intensities: [52, 30, 35, 40],
  },
];

function hourBucket(now = Date.now()): number {
  return Math.floor(now / (1000 * 60 * 15)); // 15-min live buckets
}

function seededJitter(seed: string, bucket: number, amplitude: number): number {
  let h = 0;
  const s = `${seed}:${bucket}`;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  const unit = (h % 1000) / 1000; // 0..1
  return Math.round((unit * 2 - 1) * amplitude);
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function windowFactor(days: OutbreakWindowDays): number {
  if (days === 7) return 0.72;
  if (days === 90) return 1.18;
  return 1;
}

function diseaseFactor(diseaseKey: string | "all", topDiseaseKey: string): number {
  if (diseaseKey === "all") return 1;
  if (diseaseKey === topDiseaseKey) return 1.12;
  return 0.55;
}

export function getOutbreakFillClass(level: OutbreakIntensityLevel): string {
  switch (level) {
    case "high":
      return "fill-[#C44536] stroke-[#8f2f24]";
    case "medium":
      return "fill-[#F4B942] stroke-[#c48f20]";
    case "low":
      return "fill-[#8FD19E] stroke-[#3F8C5F]";
    default:
      return "fill-[#E4ECE6] stroke-[#c5d2c9] dark:fill-[#243B30] dark:stroke-[#243B30]";
  }
}

export function buildOutbreakLiveSnapshot(input?: {
  windowDays?: OutbreakWindowDays;
  diseaseKey?: string | "all";
  now?: number;
}): OutbreakLiveSnapshot {
  const windowDays = input?.windowDays ?? 30;
  const diseaseKey = input?.diseaseKey ?? "all";
  const now = input?.now ?? Date.now();
  const bucket = hourBucket(now);
  const wFactor = windowFactor(windowDays);

  const districts: DistrictOutbreakCell[] = BASE_DISTRICTS.map((d) => {
    const dFactor = diseaseFactor(diseaseKey, d.topDiseaseKey);
    const jitter = seededJitter(d.districtCode, bucket, 6);
    const intensity = clamp(
      Math.round(d.baseIntensity * wFactor * dFactor + jitter),
      0,
      100
    );
    const reportJitter = seededJitter(`${d.districtCode}-r`, bucket, 3);
    const reportCount = Math.max(
      0,
      Math.round(d.baseReports * wFactor * dFactor + reportJitter)
    );
    return {
      districtCode: d.districtCode,
      nameBn: d.nameBn,
      nameEn: d.nameEn,
      map: d.map,
      intensity,
      reportCount,
      topDiseaseKey:
        diseaseKey === "all" ? d.topDiseaseKey : diseaseKey || d.topDiseaseKey,
      trend: d.trend,
      isOfficerFocus: d.isOfficerFocus,
    };
  });

  const unionRows: OutbreakHeatmapRow[] = UNION_BASE.map((row) => ({
    ...row,
    intensities: row.intensities.map((value, idx) => {
      const disease = outbreakHeatmapDiseases[idx];
      const dFactor =
        diseaseKey === "all" || disease?.key === diseaseKey ? 1 : 0.45;
      const jitter = seededJitter(`${row.unionValue}-${idx}`, bucket, 5);
      return clamp(Math.round(value * wFactor * dFactor + jitter), 0, 100);
    }),
  }));

  const highAlertDistricts = districts.filter(
    (d) => getOutbreakIntensityLevel(d.intensity) === "high"
  ).length;
  const activeDistricts = districts.filter((d) => d.intensity > 0).length;
  const totalReports = districts.reduce((sum, d) => sum + d.reportCount, 0);
  const peak = districts.reduce((best, d) =>
    d.intensity > best.intensity ? d : best
  );

  return {
    asOf: new Date(now).toISOString(),
    windowDays,
    diseaseKey,
    districts,
    unionRows,
    diseases: outbreakHeatmapDiseases,
    totals: {
      activeDistricts,
      highAlertDistricts,
      totalReports,
      peakDistrictCode: peak.districtCode,
      peakIntensity: peak.intensity,
    },
  };
}
