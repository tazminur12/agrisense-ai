export type LandUnit = "bigha" | "acre" | "hectare";
export type SoilType = "clay" | "loam" | "sandy" | "silt";
export type ExpenseCategory =
  | "fertilizer"
  | "seeds"
  | "labor"
  | "pesticide"
  | "other";
export type InventoryCategory = "seed" | "fertilizer" | "tool" | "pesticide";
export type HarvestUnit = "kg" | "mon" | "ton";
export type WorkerStatus = "active" | "inactive";
export type CropStage = "seedling" | "growth" | "flowering" | "harvest";

export interface FarmJournalEntry {
  id: string;
  farmId: string;
  imageUrl: string;
  caption: string;
  cropStage: CropStage;
  date: string;
  linkedDiseaseReportId?: string;
}

export interface FarmExpense {
  id: string;
  date: string;
  category: ExpenseCategory;
  amount: number;
  note: string;
}

export interface FarmWorker {
  id: string;
  name: string;
  roleBn: string;
  roleEn: string;
  phone: string;
  dailyWage: number;
  status: WorkerStatus;
  presentToday: boolean;
}

export interface HarvestRecord {
  id: string;
  cropBn: string;
  cropEn: string;
  date: string;
  quantity: number;
  unit: HarvestUnit;
  qualityGrade: string;
}

export interface InventoryItem {
  id: string;
  nameBn: string;
  nameEn: string;
  category: InventoryCategory;
  quantity: number;
  unitBn: string;
  unitEn: string;
  lowStockThreshold: number;
}

export interface FarmDiseaseReport {
  id: string;
  diseaseBn: string;
  diseaseEn: string;
  date: string;
  confidence: number;
}

export interface FarmWeatherAlert {
  id: string;
  messageBn: string;
  messageEn: string;
  severity: "watch" | "warning";
  date: string;
}

export interface Farm {
  id: string;
  name: string;
  location: string;
  /** Optional pin; when missing, resolved from location text via BD districts. */
  lat?: number;
  lng?: number;
  districtCode?: string;
  landSize: number;
  landUnit: LandUnit;
  soilType: SoilType;
  currentCropBn: string;
  currentCropEn: string;
  thumbnailUrl: string;
  expenses: FarmExpense[];
  workers: FarmWorker[];
  harvests: HarvestRecord[];
  inventory: InventoryItem[];
  diseaseReports: FarmDiseaseReport[];
  weatherAlerts: FarmWeatherAlert[];
  journalEntries: FarmJournalEntry[];
}

function daysAgo(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().split("T")[0];
}

export const initialFarms: Farm[] = [
  {
    id: "farm-1",
    name: "উত্তর মাঠ",
    location: "টাঙ্গাইল, ঢাকা বিভাগ",
    lat: 24.2513,
    lng: 89.9167,
    districtCode: "tangail",
    landSize: 5,
    landUnit: "bigha",
    soilType: "loam",
    currentCropBn: "ধান (বোরো)",
    currentCropEn: "Rice (Boro)",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=240&fit=crop",
    expenses: [
      {
        id: "exp-1",
        date: daysAgo(3),
        category: "fertilizer",
        amount: 8500,
        note: "ইউরিয়া ও টিএসপি",
      },
      {
        id: "exp-2",
        date: daysAgo(10),
        category: "labor",
        amount: 12000,
        note: "রোপণ শ্রমিক",
      },
      {
        id: "exp-3",
        date: daysAgo(15),
        category: "seeds",
        amount: 6000,
        note: "ব্রি ধান বীজ",
      },
    ],
    workers: [
      {
        id: "w-1",
        name: "করিম মিয়া",
        roleBn: "মাঠ পরিচালক",
        roleEn: "Field Manager",
        phone: "01712345678",
        dailyWage: 800,
        status: "active",
        presentToday: true,
      },
      {
        id: "w-2",
        name: "জামাল হোসেন",
        roleBn: "সেচকর্মী",
        roleEn: "Irrigation Worker",
        phone: "01812345679",
        dailyWage: 600,
        status: "active",
        presentToday: false,
      },
    ],
    harvests: [
      {
        id: "h-1",
        cropBn: "ধান (আমন)",
        cropEn: "Rice (Aman)",
        date: daysAgo(120),
        quantity: 45,
        unit: "mon",
        qualityGrade: "A",
      },
    ],
    inventory: [
      {
        id: "inv-1",
        nameBn: "ইউরিয়া সার",
        nameEn: "Urea Fertilizer",
        category: "fertilizer",
        quantity: 120,
        unitBn: "কেজি",
        unitEn: "kg",
        lowStockThreshold: 50,
      },
      {
        id: "inv-2",
        nameBn: "কীটনাশক (সাইপারমethrin)",
        nameEn: "Pesticide (Cypermethrin)",
        category: "pesticide",
        quantity: 8,
        unitBn: "লিটার",
        unitEn: "L",
        lowStockThreshold: 10,
      },
    ],
    diseaseReports: [
      {
        id: "dr-1",
        diseaseBn: "ধানের ব্লাস্ট",
        diseaseEn: "Rice Blast",
        date: daysAgo(2),
        confidence: 94,
      },
    ],
    weatherAlerts: [
      {
        id: "wa-1",
        messageBn: "আগামী ২৪ ঘণ্টায় ভারী বৃষ্টির সম্ভাবনা",
        messageEn: "Heavy rain expected in the next 24 hours",
        severity: "watch",
        date: daysAgo(0),
      },
    ],
    journalEntries: [
      {
        id: "je-1",
        farmId: "farm-1",
        imageUrl:
          "https://images.unsplash.com/photo-1530836369751-79bcf412f572?w=600&h=600&fit=crop",
        caption: "চারা রোপণের ১৫ দিন — সবুজ ও সুস্থ দেখাচ্ছে",
        cropStage: "seedling",
        date: daysAgo(2),
        linkedDiseaseReportId: "dr-1",
      },
      {
        id: "je-2",
        farmId: "farm-1",
        imageUrl:
          "https://images.unsplash.com/photo-1574323347407-f5e1c6a1c3c7?w=600&h=600&fit=crop",
        caption: "গাছগুলো দ্রুত বাড়ছে, সার দেওয়া হয়েছে",
        cropStage: "growth",
        date: daysAgo(18),
      },
      {
        id: "je-3",
        farmId: "farm-1",
        imageUrl:
          "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=600&fit=crop",
        caption: "মাঠে সবুজ ঢেউ — খুব ভালো বৃদ্ধি",
        cropStage: "growth",
        date: daysAgo(35),
      },
      {
        id: "je-4",
        farmId: "farm-1",
        imageUrl:
          "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=600&fit=crop",
        caption: "রোপণের প্রথম দিন",
        cropStage: "seedling",
        date: daysAgo(60),
      },
      {
        id: "je-5",
        farmId: "farm-1",
        imageUrl:
          "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=600&h=600&fit=crop",
        caption: "কিছু পাতায় হলুদ দাগ দেখা গেছে",
        cropStage: "growth",
        date: daysAgo(90),
      },
    ],
  },
  {
    id: "farm-2",
    name: "দক্ষিণ বাগান",
    location: "পুঠিয়া, রাজশাহী",
    lat: 24.3745,
    lng: 88.6042,
    districtCode: "rajshahi",
    landSize: 3,
    landUnit: "acre",
    soilType: "clay",
    currentCropBn: "টমেটো",
    currentCropEn: "Tomato",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=240&fit=crop",
    expenses: [
      {
        id: "exp-4",
        date: daysAgo(5),
        category: "pesticide",
        amount: 3200,
        note: "ছত্রাকনাশক",
      },
    ],
    workers: [],
    harvests: [],
    inventory: [
      {
        id: "inv-3",
        nameBn: "টমেটো বীজ",
        nameEn: "Tomato Seeds",
        category: "seed",
        quantity: 2,
        unitBn: "কেজি",
        unitEn: "kg",
        lowStockThreshold: 5,
      },
    ],
    diseaseReports: [],
    weatherAlerts: [],
    journalEntries: [
      {
        id: "je-6",
        farmId: "farm-2",
        imageUrl:
          "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=600&fit=crop",
        caption: "টমেটো গাছে প্রথম ফুল",
        cropStage: "flowering",
        date: daysAgo(5),
      },
      {
        id: "je-7",
        farmId: "farm-2",
        imageUrl:
          "https://images.unsplash.com/photo-1592419044706-39796d40bc98?w=600&h=600&fit=crop",
        caption: "চারা লাগানোর এক সপ্তাহ পর",
        cropStage: "seedling",
        date: daysAgo(28),
      },
    ],
  },
  {
    id: "farm-3",
    name: "পশ্চিম প্লট",
    location: "দাকোপ, খুলনা",
    lat: 22.8456,
    lng: 89.5403,
    districtCode: "khulna",
    landSize: 2,
    landUnit: "hectare",
    soilType: "sandy",
    currentCropBn: "পেঁয়াজ",
    currentCropEn: "Onion",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=400&h=240&fit=crop",
    expenses: [],
    workers: [
      {
        id: "w-3",
        name: "রফিকুল ইসলাম",
        roleBn: "সাধারণ শ্রমিক",
        roleEn: "General Laborer",
        phone: "01912345680",
        dailyWage: 700,
        status: "active",
        presentToday: true,
      },
    ],
    harvests: [],
    inventory: [],
    diseaseReports: [],
    weatherAlerts: [
      {
        id: "wa-2",
        messageBn: "নিম্নাঞ্চলে বন্যার ঝুঁকি বেড়েছে",
        messageEn: "Flood risk increased in low-lying areas",
        severity: "warning",
        date: daysAgo(0),
      },
    ],
    journalEntries: [],
  },
];

export function createEmptyFarm(
  data: Pick<
    Farm,
    "name" | "location" | "landSize" | "landUnit" | "soilType"
  > &
    Partial<Pick<Farm, "lat" | "lng" | "districtCode">>
): Farm {
  return {
    id: `farm-${Date.now()}`,
    ...data,
    currentCropBn: "—",
    currentCropEn: "—",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=240&fit=crop",
    expenses: [],
    workers: [],
    harvests: [],
    inventory: [],
    diseaseReports: [],
    weatherAlerts: [],
    journalEntries: [],
  };
}
