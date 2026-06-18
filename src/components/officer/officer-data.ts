import type { BilingualText } from "@/components/disease-detection/disease-detection-data";
import type { OfficerProfile } from "@/types/admin";

function daysAgo(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString();
}

export type VerificationStatus = "pending" | "verified" | "corrected" | "more_info";
export type DiseaseSeverity = "low" | "medium" | "high";
export type FarmHealthStatus = "healthy" | "at_risk" | "critical";
export type AdvisoryPriority = "urgent" | "normal";
export type AdvisoryStatus = "open" | "resolved";

export interface VerificationCase {
  id: string;
  imageUrl: string;
  farmerNameBn: string;
  farmerNameEn: string;
  farmNameBn: string;
  farmNameEn: string;
  locationBn: string;
  locationEn: string;
  cropBn: string;
  cropEn: string;
  diseaseName: BilingualText;
  confidence: number;
  severity: DiseaseSeverity;
  cause: BilingualText;
  treatment: { bn: string[]; en: string[] };
  pesticide: BilingualText;
  submittedAt: string;
  status: VerificationStatus;
  urgent: boolean;
}

export interface RegionFarmer {
  id: string;
  farmerNameBn: string;
  farmerNameEn: string;
  farmNameBn: string;
  farmNameEn: string;
  villageBn: string;
  villageEn: string;
  unionBn: string;
  unionEn: string;
  currentCropBn: string;
  currentCropEn: string;
  lastReportDate: string | null;
  healthStatus: FarmHealthStatus;
  lat: number;
  lng: number;
  diseaseHistoryCount: number;
}

export interface AdvisoryThread {
  id: string;
  farmerNameBn: string;
  farmerNameEn: string;
  farmNameBn: string;
  farmNameEn: string;
  subjectBn: string;
  subjectEn: string;
  priority: AdvisoryPriority;
  status: AdvisoryStatus;
  createdAt: string;
  messages: {
    id: string;
    from: "farmer" | "officer";
    textBn: string;
    textEn: string;
    at: string;
  }[];
}

export interface OfficerAnnouncement {
  id: string;
  titleBn: string;
  titleEn: string;
  bodyBn: string;
  bodyEn: string;
  audienceBn: string;
  audienceEn: string;
  sentAt: string;
  reachCount: number;
  scheduled: boolean;
}

export interface TrainingSession {
  id: string;
  titleBn: string;
  titleEn: string;
  date: string;
  locationBn: string;
  locationEn: string;
  descriptionBn: string;
  descriptionEn: string;
  invitedCount: number;
  attendanceNotesBn?: string;
  attendanceNotesEn?: string;
  past: boolean;
}

export interface OfficerActivityItem {
  id: string;
  type: "verification" | "message";
  titleBn: string;
  titleEn: string;
  at: string;
}

export interface RegionMapPin {
  id: string;
  farmNameBn: string;
  farmNameEn: string;
  healthStatus: FarmHealthStatus;
  lat: number;
  lng: number;
}

export const mockOfficerProfile: OfficerProfile = {
  id: "officer-1",
  role: "agriculture_officer",
  fullName: "মো. আব্দুল করিম",
  email: "karim.officer@agrisense.ai",
  designationBn: "উপ-সহকারী কৃষি কর্মকর্তা",
  designationEn: "Sub-Assistant Agriculture Officer",
  regionBn: "কুষ্টিয়া সদর উপজেলা",
  regionEn: "Kushtia Sadar Upazila",
  upazilaBn: "কুষ্টিয়া সদর",
  upazilaEn: "Kushtia Sadar",
  phone: "+880 1711-223344",
  photoUrl:
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
  certified: true,
};

export const officerOverviewStats = {
  totalFarmers: 142,
  pendingVerifications: 7,
  topDiseaseBn: "ধানের ব্লাস্ট",
  topDiseaseEn: "Rice Blast",
  blastFarmCount: 5,
};

export const diseaseAlertBanner = {
  diseaseBn: "ব্লাস্ট রোগ",
  diseaseEn: "Blast disease",
  farmCount: 5,
};

export const regionMapPins: RegionMapPin[] = [
  { id: "p1", farmNameBn: "রহিমের ধান ক্ষেত", farmNameEn: "Rahim's Rice Field", healthStatus: "critical", lat: 23.89, lng: 89.12 },
  { id: "p2", farmNameBn: "ফাতেমার বাগান", farmNameEn: "Fatema's Garden", healthStatus: "at_risk", lat: 23.91, lng: 89.14 },
  { id: "p3", farmNameBn: "করিমের পশ্চিম মাঠ", farmNameEn: "Karim West Plot", healthStatus: "healthy", lat: 23.88, lng: 89.11 },
  { id: "p4", farmNameBn: "সালমার আলু খামার", farmNameEn: "Salma Potato Farm", healthStatus: "healthy", lat: 23.92, lng: 89.15 },
  { id: "p5", farmNameBn: "জামালের টমেটো ক্ষেত", farmNameEn: "Jamal Tomato Field", healthStatus: "at_risk", lat: 23.87, lng: 89.13 },
  { id: "p6", farmNameBn: "নাসিরের ধান ক্ষেত", farmNameEn: "Nasir Rice Field", healthStatus: "critical", lat: 23.9, lng: 89.16 },
];

export const officerRecentActivity: OfficerActivityItem[] = [
  {
    id: "a1",
    type: "verification",
    titleBn: "রহিম মিয়া — ব্লাস্ট যাচাইকরণ অপেক্ষমান",
    titleEn: "Rahim Mia — blast verification pending",
    at: daysAgo(0),
  },
  {
    id: "a2",
    type: "message",
    titleBn: "ফাতেমা বেগম — সার প্রয়োগ সম্পর্কে প্রশ্ন",
    titleEn: "Fatema Begum — question about fertilizer",
    at: daysAgo(0),
  },
  {
    id: "a3",
    type: "verification",
    titleBn: "জামাল হোসেন — টমেটো রোগ যাচাইকরণ",
    titleEn: "Jamal Hossen — tomato disease verification",
    at: daysAgo(1),
  },
];

const blastAnalysis = {
  diseaseName: { bn: "ধানের ব্লাস্ট", en: "Rice Blast" },
  cause: {
    bn: "ছত্রাক Magnaporthe oryzae। আর্দ্র আবহাওয়ায় দ্রুত ছড়ায়।",
    en: "Fungus Magnaporthe oryzae. Spreads quickly in humid weather.",
  },
  treatment: {
    bn: ["আক্রান্ত গাছ আলাদা করুন", "ট্রাইসাইক্লাজল ০.১% স্প্রে", "সেচ কমান"],
    en: ["Isolate infected plants", "Spray Tricyclazole 0.1%", "Reduce irrigation"],
  },
  pesticide: {
    bn: "ট্রাইসাইকাজল ৭৫% WP — ০.৬ গ্রাম/লিটার",
    en: "Tricyclazole 75% WP — 0.6 g per liter",
  },
};

export const verificationQueue: VerificationCase[] = [
  {
    id: "vq-1",
    imageUrl: "https://images.unsplash.com/photo-1530836369250-59c0913269ba?w=600&q=80",
    farmerNameBn: "রহিম মিয়া",
    farmerNameEn: "Rahim Mia",
    farmNameBn: "উত্তর ধান ক্ষেত",
    farmNameEn: "North Rice Field",
    locationBn: "কুষ্টিয়া সদর, বারখাদা ইউনিয়ন",
    locationEn: "Kushtia Sadar, Barkhada Union",
    cropBn: "ধান (বোরো)",
    cropEn: "Rice (Boro)",
    ...blastAnalysis,
    confidence: 62,
    severity: "high",
    submittedAt: daysAgo(0),
    status: "pending",
    urgent: true,
  },
  {
    id: "vq-2",
    imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80",
    farmerNameBn: "ফাতেমা বেগম",
    farmerNameEn: "Fatema Begum",
    farmNameBn: "পূর্ব বাগান",
    farmNameEn: "East Garden",
    locationBn: "কুষ্টিয়া সদর, হারিপুর",
    locationEn: "Kushtia Sadar, Haripur",
    cropBn: "টমেটো",
    cropEn: "Tomato",
    diseaseName: { bn: "আর্লি ব্লাইট", en: "Early Blight" },
    confidence: 58,
    severity: "medium",
    cause: {
      bn: "Alternaria solani ছত্রাক। আর্দ্র পাতায় দাগ দেখা যায়।",
      en: "Alternaria solani fungus. Spots on humid leaves.",
    },
    treatment: {
      bn: ["আক্রান্ত পাতা সংগ্রহ করুন", "ম্যানকোজেব স্প্রে"],
      en: ["Remove infected leaves", "Spray Mancozeb"],
    },
    pesticide: { bn: "ম্যানকোজেব ৭৫% WP", en: "Mancozeb 75% WP" },
    submittedAt: daysAgo(0),
    status: "pending",
    urgent: false,
  },
  {
    id: "vq-3",
    imageUrl: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=80",
    farmerNameBn: "জামাল হোসেন",
    farmerNameEn: "Jamal Hossen",
    farmNameBn: "পশ্চিম প্লট",
    farmNameEn: "West Plot",
    locationBn: "কুষ্টিয়া সদর, আলমডাঙ্গা",
    locationEn: "Kushtia Sadar, Alamdanga",
    cropBn: "আলু",
    cropEn: "Potato",
    diseaseName: { bn: "অজানা পাতার দাগ", en: "Unknown leaf spot" },
    confidence: 41,
    severity: "low",
    cause: { bn: "স্পষ্ট নয় — মানব যাচাই প্রয়োজন", en: "Unclear — needs human review" },
    treatment: { bn: ["অতিরিক্ত ছবি প্রয়োজন"], en: ["Additional photos needed"] },
    pesticide: { bn: "নির্ধারিত হয়নি", en: "Not determined" },
    submittedAt: daysAgo(1),
    status: "pending",
    urgent: false,
  },
  {
    id: "vq-4",
    imageUrl: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&q=80",
    farmerNameBn: "সালমা খাতুন",
    farmerNameEn: "Salma Khatun",
    farmNameBn: "দক্ষিণ মাঠ",
    farmNameEn: "South Field",
    locationBn: "কুষ্টিয়া সদর, মিরপুর",
    locationEn: "Kushtia Sadar, Mirpur",
    cropBn: "ধান",
    cropEn: "Rice",
    ...blastAnalysis,
    confidence: 68,
    severity: "high",
    submittedAt: daysAgo(1),
    status: "pending",
    urgent: true,
  },
  {
    id: "vq-5",
    imageUrl: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600&q=80",
    farmerNameBn: "আব্দুল করিম",
    farmerNameEn: "Abdul Karim",
    farmNameBn: "কেন্দ্রীয় খামার",
    farmNameEn: "Central Farm",
    locationBn: "কুষ্টিয়া সদর, বারখাদা",
    locationEn: "Kushtia Sadar, Barkhada",
    cropBn: "ভুট্টা",
    cropEn: "Corn",
    diseaseName: { bn: "পাতা পোড়া", en: "Leaf blight" },
    confidence: 55,
    severity: "medium",
    cause: { bn: "ব্যাকটেরিয়াজনিত সম্ভাবনা", en: "Possible bacterial origin" },
    treatment: { bn: ["সেচ নিয়ন্ত্রণ", "তামা ভিত্তিক ফাঙ্গিসাইড"], en: ["Control irrigation", "Copper-based fungicide"] },
    pesticide: { bn: "কপার অক্সিক্লোরাইড", en: "Copper oxychloride" },
    submittedAt: daysAgo(2),
    status: "pending",
    urgent: false,
  },
];

export const regionFarmers: RegionFarmer[] = [
  {
    id: "rf-1",
    farmerNameBn: "রহিম মিয়া",
    farmerNameEn: "Rahim Mia",
    farmNameBn: "উত্তর ধান ক্ষেত",
    farmNameEn: "North Rice Field",
    villageBn: "বারখাদা",
    villageEn: "Barkhada",
    unionBn: "বারখাদা ইউনিয়ন",
    unionEn: "Barkhada Union",
    currentCropBn: "ধান (বোরো)",
    currentCropEn: "Rice (Boro)",
    lastReportDate: daysAgo(0),
    healthStatus: "critical",
    lat: 23.89,
    lng: 89.12,
    diseaseHistoryCount: 4,
  },
  {
    id: "rf-2",
    farmerNameBn: "ফাতেমা বেগম",
    farmerNameEn: "Fatema Begum",
    farmNameBn: "পূর্ব বাগান",
    farmNameEn: "East Garden",
    villageBn: "হারিপুর",
    villageEn: "Haripur",
    unionBn: "হারিপুর ইউনিয়ন",
    unionEn: "Haripur Union",
    currentCropBn: "টমেটো",
    currentCropEn: "Tomato",
    lastReportDate: daysAgo(2),
    healthStatus: "at_risk",
    lat: 23.91,
    lng: 89.14,
    diseaseHistoryCount: 2,
  },
  {
    id: "rf-3",
    farmerNameBn: "সালমা খাতুন",
    farmerNameEn: "Salma Khatun",
    farmNameBn: "দক্ষিণ মাঠ",
    farmNameEn: "South Field",
    villageBn: "মিরপুর",
    villageEn: "Mirpur",
    unionBn: "মিরপুর ইউনিয়ন",
    unionEn: "Mirpur Union",
    currentCropBn: "আলু",
    currentCropEn: "Potato",
    lastReportDate: daysAgo(14),
    healthStatus: "healthy",
    lat: 23.92,
    lng: 89.15,
    diseaseHistoryCount: 1,
  },
  {
    id: "rf-4",
    farmerNameBn: "জামাল হোসেন",
    farmerNameEn: "Jamal Hossen",
    farmNameBn: "পশ্চিম প্লট",
    farmNameEn: "West Plot",
    villageBn: "আলমডাঙ্গা",
    villageEn: "Alamdanga",
    unionBn: "আলমডাঙ্গা ইউনিয়ন",
    unionEn: "Alamdanga Union",
    currentCropBn: "পেঁয়াজ",
    currentCropEn: "Onion",
    lastReportDate: daysAgo(5),
    healthStatus: "at_risk",
    lat: 23.87,
    lng: 89.13,
    diseaseHistoryCount: 3,
  },
  {
    id: "rf-5",
    farmerNameBn: "নাসির উদ্দিন",
    farmerNameEn: "Nasir Uddin",
    farmNameBn: "কেন্দ্রীয় খামার",
    farmNameEn: "Central Farm",
    villageBn: "বারখাদা",
    villageEn: "Barkhada",
    unionBn: "বারখাদা ইউনিয়ন",
    unionEn: "Barkhada Union",
    currentCropBn: "ধান",
    currentCropEn: "Rice",
    lastReportDate: daysAgo(1),
    healthStatus: "critical",
    lat: 23.9,
    lng: 89.16,
    diseaseHistoryCount: 5,
  },
];

export const advisoryThreads: AdvisoryThread[] = [
  {
    id: "adv-1",
    farmerNameBn: "ফাতেমা বেগম",
    farmerNameEn: "Fatema Begum",
    farmNameBn: "পূর্ব বাগান",
    farmNameEn: "East Garden",
    subjectBn: "টমেটোতে হলুদ পাতা — সার কম নাকি রোগ?",
    subjectEn: "Yellow tomato leaves — low fertilizer or disease?",
    priority: "urgent",
    status: "open",
    createdAt: daysAgo(0),
    messages: [
      {
        id: "m1",
        from: "farmer",
        textBn: "আমার টমেটো গাছের নিচের পাতা হলুদ হয়ে যাচ্ছে। এআই বলেছে পুষ্টি ঘাটতি কিন্তু আমি নিশ্চিত নই।",
        textEn: "Lower tomato leaves are turning yellow. AI said nutrient deficiency but I'm not sure.",
        at: daysAgo(0),
      },
    ],
  },
  {
    id: "adv-2",
    farmerNameBn: "রহিম মিয়া",
    farmerNameEn: "Rahim Mia",
    farmNameBn: "উত্তর ধান ক্ষেত",
    farmNameEn: "North Rice Field",
    subjectBn: "ব্লাস্ট রোগে কোন ওষুধ প্রথমে?",
    subjectEn: "Which medicine first for blast disease?",
    priority: "urgent",
    status: "open",
    createdAt: daysAgo(1),
    messages: [
      {
        id: "m2",
        from: "farmer",
        textBn: "ব্লাস্ট শনাক্ত হয়েছে ৬২% নিশ্চয়তায়। কী ওষুধ দেব এবং কখন?",
        textEn: "Blast detected at 62% confidence. What medicine and when?",
        at: daysAgo(1),
      },
    ],
  },
  {
    id: "adv-3",
    farmerNameBn: "সালমা খাতুন",
    farmerNameEn: "Salma Khatun",
    farmNameBn: "দক্ষিণ মাঠ",
    farmNameEn: "South Field",
    subjectBn: "আলু সংরক্ষণের উপায়",
    subjectEn: "Potato storage methods",
    priority: "normal",
    status: "resolved",
    createdAt: daysAgo(5),
    messages: [
      {
        id: "m3",
        from: "farmer",
        textBn: "আলু তুলেছি, কীভাবে ভালো রাখব?",
        textEn: "Harvested potatoes, how to store well?",
        at: daysAgo(5),
      },
      {
        id: "m4",
        from: "officer",
        textBn: "ঠান্ডা, শুষ্ক ও অন্ধকার স্থানে রাখুন। বায়ু চলাচল রাখুন।",
        textEn: "Store in cool, dry, dark place with air circulation.",
        at: daysAgo(4),
      },
    ],
  },
];

export const diseaseFrequencyData = [
  { diseaseBn: "ব্লাস্ট", diseaseEn: "Blast", count: 28 },
  { diseaseBn: "আর্লি ব্লাইট", diseaseEn: "Early Blight", count: 14 },
  { diseaseBn: "ব্যাকটেরিয়াল ব্লাইট", diseaseEn: "Bacterial Blight", count: 9 },
  { diseaseBn: "পাতা পোড়া", diseaseEn: "Leaf Blight", count: 7 },
  { diseaseBn: "অজানা দাগ", diseaseEn: "Unknown Spot", count: 5 },
];

export const diseaseTrendOverTime = Array.from({ length: 30 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - (29 - i));
  return {
    date: d.toISOString().slice(0, 10),
    reports: Math.floor(2 + Math.random() * 8 + (i > 20 ? 3 : 0)),
  };
});

export const cropDistributionData = [
  { cropBn: "ধান", cropEn: "Rice", value: 58 },
  { cropBn: "আলু", cropEn: "Potato", value: 22 },
  { cropBn: "টমেটো", cropEn: "Tomato", value: 12 },
  { cropBn: "ভুট্টা", cropEn: "Corn", value: 8 },
];

export const officerAnnouncements: OfficerAnnouncement[] = [
  {
    id: "ann-1",
    titleBn: "ব্লাস্ট সতর্কতা — বারখাদা ইউনিয়ন",
    titleEn: "Blast alert — Barkhada Union",
    bodyBn: "এই সপ্তাহে ব্লাস্ট রোগ বাড়ছে। সেচ কমান এবং প্রতিরোধী জাত বিবেচনা করুন।",
    bodyEn: "Blast disease rising this week. Reduce irrigation and consider resistant varieties.",
    audienceBn: "বারখাদা ইউনিয়ন — সব কৃষক",
    audienceEn: "Barkhada Union — all farmers",
    sentAt: daysAgo(2),
    reachCount: 48,
    scheduled: false,
  },
  {
    id: "ann-2",
    titleBn: "বিনামূল্যে মাটি পরীক্ষা ক্যাম্প",
    titleEn: "Free soil testing camp",
    bodyBn: "১৫ জুলাই উপজেলা কৃষি অফিসে বিনামূল্যে মাটি পরীক্ষা।",
    bodyEn: "Free soil testing at upazila office on July 15.",
    audienceBn: "সমগ্র উপজেলা",
    audienceEn: "Entire upazila",
    sentAt: daysAgo(7),
    reachCount: 142,
    scheduled: false,
  },
];

export const trainingSessions: TrainingSession[] = [
  {
    id: "tr-1",
    titleBn: "ব্লাস্ট রোগ ব্যবস্থাপনা কর্মশালা",
    titleEn: "Blast disease management workshop",
    date: new Date(Date.now() + 3 * 86400000).toISOString(),
    locationBn: "বারখাদা কমিউনিটি সেন্টার",
    locationEn: "Barkhada Community Center",
    descriptionBn: "ব্লাস্ট শনাক্তকরণ, প্রতিরোধ ও চিকিৎসা বিষয়ে হাতে-কলমে প্রশিক্ষণ।",
    descriptionEn: "Hands-on training on blast identification, prevention, and treatment.",
    invitedCount: 35,
    past: false,
  },
  {
    id: "tr-2",
    titleBn: "মাঠ পরিদর্শন — হারিপুর",
    titleEn: "Field visit — Haripur",
    date: new Date(Date.now() + 7 * 86400000).toISOString(),
    locationBn: "হারিপুর গ্রাম",
    locationEn: "Haripur village",
    descriptionBn: "টমেটো চাষিদের সাথে মাঠ পরিদর্শন।",
    descriptionEn: "Field inspection with tomato growers.",
    invitedCount: 12,
    past: false,
  },
  {
    id: "tr-3",
    titleBn: "জৈব সার প্রয়োগ সেশন",
    titleEn: "Organic fertilizer application session",
    date: daysAgo(14),
    locationBn: "কুষ্টিয়া সদর কৃষি অফিস",
    locationEn: "Kushtia Sadar Agri Office",
    descriptionBn: "জৈব সার প্রস্তুতি ও প্রয়োগ পদ্ধতি।",
    descriptionEn: "Organic fertilizer preparation and application methods.",
    invitedCount: 40,
    attendanceNotesBn: "৩২ জন উপস্থিত ছিলেন।",
    attendanceNotesEn: "32 attendees present.",
    past: true,
  },
];

export const correctableDiseases: BilingualText[] = [
  { bn: "ধানের ব্লাস্ট", en: "Rice Blast" },
  { bn: "আর্লি ব্লাইট", en: "Early Blight" },
  { bn: "ব্যাকটেরিয়াল ব্লাইট", en: "Bacterial Blight" },
  { bn: "পাতা পোড়া", en: "Leaf Blight" },
  { bn: "পুষ্টি ঘাটতি", en: "Nutrient Deficiency" },
  { bn: "সুস্থ — রোগ নেই", en: "Healthy — no disease" },
];

export const regionUnions = [
  { bn: "সব ইউনিয়ন", en: "All unions", value: "all" },
  { bn: "বারখাদা ইউনিয়ন", en: "Barkhada Union", value: "barkhada" },
  { bn: "হারিপুর ইউনিয়ন", en: "Haripur Union", value: "haripur" },
  { bn: "মিরপুর ইউনিয়ন", en: "Mirpur Union", value: "mirpur" },
  { bn: "আলমডাঙ্গা ইউনিয়ন", en: "Alamdanga Union", value: "alamdanga" },
];

export const OFFICER_CHART_COLORS = ["#6B4226", "#3F8C5F", "#F4B942", "#8FD19E", "#C44536"];
