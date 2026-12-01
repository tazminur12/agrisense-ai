import type { BilingualText } from "@/components/disease-detection/disease-detection-data";
import type { OfficerProfile } from "@/types/admin";

function daysAgo(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString();
}

function daysFromNow(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString();
}

export type VerificationStatus = "pending" | "verified" | "corrected" | "more_info";
export type DiseaseSeverity = "low" | "medium" | "high";
export type FarmHealthStatus = "healthy" | "at_risk" | "critical";
export type AdvisoryPriority = "urgent" | "normal";
/** Active threads wait on a side; resolved closes the loop (reopen → awaiting_officer). */
export type AdvisoryStatus = "awaiting_officer" | "awaiting_farmer" | "resolved";
export type AdvisoryCategory =
  | "disease"
  | "fertilizer"
  | "weather"
  | "pest"
  | "storage"
  | "general";
export type AdvisorySource =
  | "farmer"
  | "ai_escalation"
  | "verification"
  | "officer_outreach";
export type AdvisoryMessageKind =
  | "text"
  | "advice"
  | "follow_up"
  | "outcome";

export interface AdvisoryMessage {
  id: string;
  from: "farmer" | "officer";
  kind: AdvisoryMessageKind;
  textBn: string;
  textEn: string;
  at: string;
  /** Optional field photo (disease / crop evidence). */
  imageUrl?: string;
}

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
  farmerId: string;
  farmId: string;
  officerId: string;
  officerNameBn: string;
  officerNameEn: string;
  farmerNameBn: string;
  farmerNameEn: string;
  farmNameBn: string;
  farmNameEn: string;
  subjectBn: string;
  subjectEn: string;
  category: AdvisoryCategory;
  source: AdvisorySource;
  priority: AdvisoryPriority;
  status: AdvisoryStatus;
  createdAt: string;
  updatedAt: string;
  followUpAt?: string | null;
  linkedDiseaseReportId?: string | null;
  unreadByOfficer: boolean;
  unreadByFarmer: boolean;
  /** Farmer rated whether advice helped (1–5) after resolve. */
  outcomeRating?: number | null;
  messages: AdvisoryMessage[];
}

export function isAdvisoryActive(status: AdvisoryStatus): boolean {
  return status !== "resolved";
}

export function hoursAgo(hours: number): string {
  const date = new Date();
  date.setHours(date.getHours() - hours);
  return date.toISOString();
}

export type AnnouncementAudienceType = "all" | "union" | "crop";
export type AnnouncementPriority = "normal" | "urgent";

export interface OfficerAnnouncement {
  id: string;
  titleBn: string;
  titleEn: string;
  bodyBn: string;
  bodyEn: string;
  audienceBn: string;
  audienceEn: string;
  audienceType: AnnouncementAudienceType;
  sentAt: string;
  reachCount: number;
  scheduled: boolean;
  scheduledFor?: string | null;
  priority: AnnouncementPriority;
}

export type TrainingSessionType = "workshop" | "field_visit" | "demo";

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
  sessionType: TrainingSessionType;
  unionValue?: string;
}

export interface OfficerActivityItem {
  id: string;
  type: "verification" | "message" | "announcement" | "training";
  titleBn: string;
  titleEn: string;
  at: string;
  href: string;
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
    "https://images.unsplash.com/photo-1641260783083-a0af6cf964ca?w=400&h=400&fit=crop&facepad=2&q=80",
  certified: true,
};

export const officerProfileMeta = {
  employeeId: "SAO-KUS-2847",
  joinedDate: "2018-03-15T00:00:00.000Z",
  specializationBn: "ধান ও গম রোগ ব্যবস্থাপনা, মাঠ পরিদর্শন",
  specializationEn: "Rice & wheat disease management, field inspection",
  departmentBn: "কৃষি সম্প্রসারণ অধিদপ্তর",
  departmentEn: "Department of Agricultural Extension",
  officeAddressBn: "কুষ্টিয়া সদর উপজেলা কৃষি অফিস, কুষ্টিয়া-৭০০০",
  officeAddressEn: "Kushtia Sadar Upazila Agri Office, Kushtia-7000",
};

export const officerProfileMetrics = {
  farmersManaged: 142,
  verificationsHandled: 124,
  sessionsConducted: 18,
  announcementsSent: 26,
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
    href: "/officer/verification",
  },
  {
    id: "a2",
    type: "message",
    titleBn: "ফাতেমা বেগম — সার প্রয়োগ সম্পর্কে প্রশ্ন",
    titleEn: "Fatema Begum — question about fertilizer",
    at: daysAgo(0),
    href: "/officer/advisory",
  },
  {
    id: "a3",
    type: "verification",
    titleBn: "জামাল হোসেন — টমেটো রোগ যাচাইকরণ",
    titleEn: "Jamal Hossen — tomato disease verification",
    at: daysAgo(1),
    href: "/officer/verification",
  },
  {
    id: "a4",
    type: "announcement",
    titleBn: "ব্লাস্ট সতর্কতা ঘোষণা পাঠানো হয়েছে",
    titleEn: "Blast alert announcement sent",
    at: daysAgo(2),
    href: "/officer/announcements",
  },
  {
    id: "a5",
    type: "training",
    titleBn: "ব্লাস্ট রোগ কর্মশালা — ৩ দিন পর",
    titleEn: "Blast disease workshop — in 3 days",
    at: daysAgo(0),
    href: "/officer/training",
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
    farmerId: "farmer-fatema",
    farmId: "farm-east-garden",
    officerId: "officer-demo",
    officerNameBn: "কৃষি অফিসার করিম",
    officerNameEn: "Officer Karim",
    farmerNameBn: "ফাতেমা বেগম",
    farmerNameEn: "Fatema Begum",
    farmNameBn: "পূর্ব বাগান",
    farmNameEn: "East Garden",
    subjectBn: "টমেটোতে হলুদ পাতা — সার কম নাকি রোগ?",
    subjectEn: "Yellow tomato leaves — low fertilizer or disease?",
    category: "fertilizer",
    source: "ai_escalation",
    priority: "urgent",
    status: "awaiting_officer",
    createdAt: hoursAgo(14),
    updatedAt: hoursAgo(2),
    followUpAt: daysFromNow(2),
    linkedDiseaseReportId: "dr-ai-12",
    unreadByOfficer: true,
    unreadByFarmer: false,
    messages: [
      {
        id: "m1a",
        from: "farmer",
        kind: "text",
        textBn:
          "আমার টমেটো গাছের নিচের পাতা হলুদ হয়ে যাচ্ছে। এআই বলেছে পুষ্টি ঘাটতি কিন্তু আমি নিশ্চিত নই।",
        textEn:
          "Lower tomato leaves are turning yellow. AI said nutrient deficiency but I'm not sure.",
        at: hoursAgo(14),
        imageUrl:
          "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=600&h=400&fit=crop",
      },
      {
        id: "m1b",
        from: "officer",
        kind: "advice",
        textBn:
          "ছবি দেখে নাইট্রোজেন ঘাটতির মতোই লাগছে। আগামী ২ দিন ইউরিয়া হালকা ডোজ দিন, পাতায় পানি জমতে দেবেন না।",
        textEn:
          "Looks like nitrogen deficiency from the photo. Apply a light urea dose over 2 days and avoid waterlogging on leaves.",
        at: hoursAgo(10),
      },
      {
        id: "m1c",
        from: "farmer",
        kind: "text",
        textBn: "ইউরিয়া দিয়েছি। নতুন পাতা এখনো হালকা হলুদ — আর কী করব?",
        textEn: "Applied urea. New leaves still pale yellow — what else should I do?",
        at: hoursAgo(2),
      },
    ],
  },
  {
    id: "adv-2",
    farmerId: "farmer-rahim",
    farmId: "farm-north-rice",
    officerId: "officer-demo",
    officerNameBn: "কৃষি অফিসার করিম",
    officerNameEn: "Officer Karim",
    farmerNameBn: "রহিম মিয়া",
    farmerNameEn: "Rahim Mia",
    farmNameBn: "উত্তর ধান ক্ষেত",
    farmNameEn: "North Rice Field",
    subjectBn: "ব্লাস্ট রোগে কোন ওষুধ প্রথমে?",
    subjectEn: "Which medicine first for blast disease?",
    category: "disease",
    source: "verification",
    priority: "urgent",
    status: "awaiting_farmer",
    createdAt: daysAgo(1),
    updatedAt: hoursAgo(6),
    followUpAt: daysFromNow(1),
    linkedDiseaseReportId: "dr-blast-62",
    unreadByOfficer: false,
    unreadByFarmer: true,
    messages: [
      {
        id: "m2a",
        from: "farmer",
        kind: "text",
        textBn: "ব্লাস্ট শনাক্ত হয়েছে ৬২% নিশ্চয়তায়। কী ওষুধ দেব এবং কখন?",
        textEn: "Blast detected at 62% confidence. What medicine and when?",
        at: daysAgo(1),
        imageUrl:
          "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop",
      },
      {
        id: "m2b",
        from: "officer",
        kind: "advice",
        textBn:
          "ট্রাইসাইক্লাজল ৭৫ WP — প্রতি লিটার পানিতে ০.৬ গ্রাম। সকালে স্প্রে করুন, বৃষ্টির আগে নয়। আক্রান্ত পাতা কেটে ফেলুন।",
        textEn:
          "Tricyclazole 75 WP — 0.6 g per litre. Spray in the morning, not before rain. Remove infected leaves.",
        at: hoursAgo(18),
      },
      {
        id: "m2c",
        from: "officer",
        kind: "follow_up",
        textBn:
          "৪৮ ঘণ্টা পর ছবি পাঠাবেন? নতুন দাগ বেড়েছে কি না দেখে পরবর্তী ডোজ ঠিক করব।",
        textEn:
          "Can you send a photo in 48 hours? I'll decide the next dose based on whether spots spread.",
        at: hoursAgo(6),
      },
    ],
  },
  {
    id: "adv-3",
    farmerId: "farmer-salma",
    farmId: "farm-south-field",
    officerId: "officer-demo",
    officerNameBn: "কৃষি অফিসার করিম",
    officerNameEn: "Officer Karim",
    farmerNameBn: "সালমা খাতুন",
    farmerNameEn: "Salma Khatun",
    farmNameBn: "দক্ষিণ মাঠ",
    farmNameEn: "South Field",
    subjectBn: "আলু সংরক্ষণের উপায়",
    subjectEn: "Potato storage methods",
    category: "storage",
    source: "farmer",
    priority: "normal",
    status: "resolved",
    createdAt: daysAgo(5),
    updatedAt: daysAgo(3),
    followUpAt: null,
    unreadByOfficer: false,
    unreadByFarmer: false,
    outcomeRating: 5,
    messages: [
      {
        id: "m3a",
        from: "farmer",
        kind: "text",
        textBn: "আলু তুলেছি, কীভাবে ভালো রাখব?",
        textEn: "Harvested potatoes, how to store well?",
        at: daysAgo(5),
      },
      {
        id: "m3b",
        from: "officer",
        kind: "advice",
        textBn:
          "ঠান্ডা, শুষ্ক ও অন্ধকার স্থানে রাখুন। বায়ু চলাচল রাখুন। ক্ষতযুক্ত আলু আলাদা করুন।",
        textEn:
          "Store in a cool, dry, dark place with airflow. Separate any damaged tubers.",
        at: daysAgo(4),
      },
      {
        id: "m3c",
        from: "farmer",
        kind: "outcome",
        textBn: "ধন্যবাদ — ছায়াযুক্ত ঘরে সাজিয়ে রেখেছি, ভালো আছে।",
        textEn: "Thanks — stacked them in a shaded shed, looking good.",
        at: daysAgo(3),
      },
    ],
  },
  {
    id: "adv-4",
    farmerId: "farmer-karim-mia",
    farmId: "farm-1",
    officerId: "officer-demo",
    officerNameBn: "কৃষি অফিসার করিম",
    officerNameEn: "Officer Karim",
    farmerNameBn: "করিম মিয়া",
    farmerNameEn: "Karim Mia",
    farmNameBn: "উত্তর মাঠ",
    farmNameEn: "North Field",
    subjectBn: "সেচ কমাবো নাকি বাড়াবো — আগামী বৃষ্টি?",
    subjectEn: "Reduce or increase irrigation — rain ahead?",
    category: "weather",
    source: "officer_outreach",
    priority: "normal",
    status: "awaiting_farmer",
    createdAt: hoursAgo(20),
    updatedAt: hoursAgo(8),
    followUpAt: daysFromNow(1),
    unreadByOfficer: false,
    unreadByFarmer: true,
    messages: [
      {
        id: "m4a",
        from: "officer",
        kind: "text",
        textBn:
          "আপনার এলাকায় আগামী ২৪ ঘণ্টায় বৃষ্টির সম্ভাবনা বেশি। আজ সেচ না দিয়ে জল নিষ্কাশন খোলা রাখুন।",
        textEn:
          "Heavy rain likely in your area within 24h. Skip irrigation today and keep drainage open.",
        at: hoursAgo(20),
      },
      {
        id: "m4b",
        from: "officer",
        kind: "follow_up",
        textBn: "মাঠে পানি জমলে ছবি পাঠাবেন — প্রয়োজনে স্থানীয় দল পাঠাব।",
        textEn: "Send a photo if water stagnates — I can dispatch a local team if needed.",
        at: hoursAgo(8),
      },
    ],
  },
];

export const ADVISORY_QUICK_REPLIES: {
  id: string;
  category: AdvisoryCategory;
  textBn: string;
  textEn: string;
}[] = [
  {
    id: "qr-spray",
    category: "disease",
    textBn: "সকালে স্প্রে করুন, বৃষ্টির আগে নয়। ৭ দিন পর পুনরায় মূল্যায়ন করব।",
    textEn: "Spray in the morning, not before rain. We'll reassess in 7 days.",
  },
  {
    id: "qr-urea",
    category: "fertilizer",
    textBn: "হালকা ইউরিয়া ডোজ দিন এবং ৪৮ ঘণ্টা পর ছবি পাঠান।",
    textEn: "Apply a light urea dose and send a photo after 48 hours.",
  },
  {
    id: "qr-drain",
    category: "weather",
    textBn: "সেচ বন্ধ রাখুন, নালা খোলা রাখুন। পানি জমলে জানান।",
    textEn: "Hold irrigation, keep drains open. Tell me if water stagnates.",
  },
  {
    id: "qr-follow",
    category: "general",
    textBn: "এই পরামর্শ অনুসরণ করে ২ দিন পর ফলাফল জানাবেন?",
    textEn: "Please follow this advice and share results in 2 days?",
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
  const base = 3 + Math.sin(i / 4) * 2;
  const reports = Math.floor(base + (i > 22 ? (i - 22) * 0.6 : 0));
  return {
    date: d.toISOString().slice(0, 10),
    reports,
  };
});

export const officerRegionWeather = {
  tempC: 31,
  humidity: 82,
  windKph: 12,
  conditionMain: "Clouds" as const,
  rainPopNext24: 0.72,
  alertActive: true,
  alertBn:
    "আর্দ্র আবহাওয়ায় ব্লাস্ট ছড়ানোর ঝুঁকি বেশি — সেচ কমান ও ক্ষেত পরিদর্শন বাড়ান",
  alertEn:
    "Humid conditions increase blast spread risk — reduce irrigation and increase field visits",
  agriNoteBn: "আগামী ২৪ ঘণ্টায় প্রবল বৃষ্টির সম্ভাবনা — স্প্রে ও সার প্রয়োগ পিছিয়ে দিন",
  agriNoteEn: "Heavy rain likely in 24h — postpone spray and fertilizer application",
};

export function getOfficerMiniTrendData(days = 14) {
  return diseaseTrendOverTime.slice(-days).map((d) => ({
    ...d,
    label: d.date.slice(5),
  }));
}

export function getOfficerTrendSummary(days = 14) {
  const data = diseaseTrendOverTime.slice(-days);
  const total = data.reduce((sum, d) => sum + d.reports, 0);
  const half = Math.floor(days / 2);
  const recent = data.slice(-half);
  const prior = data.slice(-days, -half);
  const recentAvg = recent.reduce((s, d) => s + d.reports, 0) / recent.length;
  const priorAvg = prior.reduce((s, d) => s + d.reports, 0) / prior.length;
  const direction: "up" | "down" | "stable" =
    recentAvg > priorAvg * 1.08 ? "up" : recentAvg < priorAvg * 0.92 ? "down" : "stable";
  return { total, direction };
}

export type SeasonEventType = "boro" | "aman" | "spray" | "harvest";

export type SeasonEventStatus = "active" | "upcoming" | "past";

export interface SeasonCalendarEvent {
  id: string;
  type: SeasonEventType;
  titleBn: string;
  titleEn: string;
  descBn: string;
  descEn: string;
  startDate: string;
  endDate: string;
}

export const seasonCalendarEvents: SeasonCalendarEvent[] = [
  {
    id: "season-aman-transplant",
    type: "aman",
    titleBn: "আমন রোপণ সময় — চারা রোপণ",
    titleEn: "Aman season — transplant window",
    descBn: "আমন ধানের চারা রোপণের উপযুক্ত সময়। পানি ব্যবস্থাপনা ও বীজbed থেকে সুস্থ চারা নিশ্চিত করুন।",
    descEn: "Optimal period for aman rice transplanting. Manage water and use healthy seedlings from seedbeds.",
    startDate: daysAgo(18),
    endDate: daysFromNow(42),
  },
  {
    id: "season-spray-blast",
    type: "spray",
    titleBn: "ব্লাস্ট নিয়ন্ত্রণ — স্প্রে সময়",
    titleEn: "Blast control — spray window",
    descBn: "আর্দ্র আবহাওয়ায় ব্লাস্ট ঝুঁকি বেশি। ট্রাইসাইক্লাজল বা প্রয়োজনীয় fungicide স্প্রে করুন।",
    descEn: "Humid weather increases blast risk. Apply tricyclazole or recommended fungicide spray.",
    startDate: daysAgo(7),
    endDate: daysFromNow(14),
  },
  {
    id: "season-boro-prep",
    type: "boro",
    titleBn: "বোরো — পরবর্তী মৌসুম প্রস্তুতি",
    titleEn: "Boro — next season preparation",
    descBn: "বীজbed ও জমি প্রস্তুতির পরিকল্পনা শুরু করুন। প্রতিরোধী জাত ও সার ব্যবস্থাপনা ঠিক করুন।",
    descEn: "Begin planning seedbed and land preparation. Arrange resistant varieties and fertilizer.",
    startDate: daysFromNow(165),
    endDate: daysFromNow(210),
  },
  {
    id: "season-aman-harvest",
    type: "harvest",
    titleBn: "আমন ফলন সংগ্রহ — অনুস্মারক",
    titleEn: "Aman harvest — reminder",
    descBn: "আমন ধান কাটার optimum সময় নovember–december। শুষ্ক আবহাওয়ার ৫–৭ দিন আগে পরিকল্পনা করুন।",
    descEn: "Optimal aman harvest falls in Nov–Dec. Plan 5–7 days ahead of dry weather.",
    startDate: daysFromNow(140),
    endDate: daysFromNow(175),
  },
];

export function getSeasonEventStatus(
  event: SeasonCalendarEvent,
  now = new Date()
): SeasonEventStatus {
  const start = new Date(event.startDate).getTime();
  const end = new Date(event.endDate).getTime();
  const ts = now.getTime();
  if (ts >= start && ts <= end) return "active";
  if (ts < start) return "upcoming";
  return "past";
}

export interface OutbreakHeatmapDisease {
  key: string;
  diseaseBn: string;
  diseaseEn: string;
}

export interface OutbreakHeatmapRow {
  unionValue: string;
  unionBn: string;
  unionEn: string;
  /** Intensity 0–100 per disease column (same order as outbreakHeatmapDiseases) */
  intensities: number[];
}

export const outbreakHeatmapDiseases: OutbreakHeatmapDisease[] = [
  { key: "blast", diseaseBn: "ব্লাস্ট", diseaseEn: "Blast" },
  { key: "early_blight", diseaseBn: "আর্লি ব্লাইট", diseaseEn: "Early Blight" },
  { key: "bacterial", diseaseBn: "ব্যাক. ব্লাইট", diseaseEn: "Bact. Blight" },
  { key: "leaf_blight", diseaseBn: "পাতা পোড়া", diseaseEn: "Leaf Blight" },
];

export const outbreakHeatmapRows: OutbreakHeatmapRow[] = [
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

export type OutbreakIntensityLevel = "none" | "low" | "medium" | "high";

export function getOutbreakIntensityLevel(value: number): OutbreakIntensityLevel {
  if (value <= 0) return "none";
  if (value < 30) return "low";
  if (value < 60) return "medium";
  return "high";
}

export const officerDailyBrief = {
  summaryBn:
    "আজ আপনার এলাকায় ব্লাস্ট রোগের প্রাদুর্ভাব বারখাদা ও আলমডাঙ্গা ইউনিয়নে সবচেয়ে বেশি। আর্দ্র আবহাওয়ায় ৭টি যাচাইকরণ অপেক্ষমান এবং ২টি জরুরি পরামর্শ খোলা আছে। আমন রোপণের সময় চলছে — কৃষকদের সময়মতো চারা রোপণ ও সেচ ব্যবস্থাপনার পরামর্শ দিন।",
  summaryEn:
    "Today in your region, blast disease is highest in Barkhada and Alamdanga unions. Humid weather leaves 7 verifications pending and 2 urgent advisory threads open. Aman transplant window is active — advise farmers on timely transplanting and irrigation.",
  highlightsBn: [
    "বারখাদায় ব্লাস্ট তীব্রতা ৮৮% — মাঠ পরিদর্শন অগ্রাধিকার",
    "আগামী ২৪ ঘণ্টায় ৭২% বৃষ্টির সম্ভাবনা — স্প্রে পিছিয়ে দিন",
    "আমন চারা রোপণ সময় সক্রিয় — ইউনিয়নভিত্তিক সচেতনতা বাড়ান",
  ],
  highlightsEn: [
    "Blast intensity 88% in Barkhada — prioritize field visits",
    "72% rain chance in 24h — postpone spraying",
    "Aman transplant window active — raise union-level awareness",
  ],
  generatedAt: new Date().toISOString(),
};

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
    audienceType: "union",
    sentAt: daysAgo(2),
    reachCount: 48,
    scheduled: false,
    priority: "urgent",
  },
  {
    id: "ann-2",
    titleBn: "বিনামূল্যে মাটি পরীক্ষা ক্যাম্প",
    titleEn: "Free soil testing camp",
    bodyBn: "১৫ জুলাই উপজেলা কৃষি অফিসে বিনামূল্যে মাটি পরীক্ষা।",
    bodyEn: "Free soil testing at upazila office on July 15.",
    audienceBn: "সমগ্র উপজেলা",
    audienceEn: "Entire upazila",
    audienceType: "all",
    sentAt: daysAgo(7),
    reachCount: 142,
    scheduled: false,
    priority: "normal",
  },
  {
    id: "ann-3",
    titleBn: "ধান কাটার পর স্ট্রো পরিচালনা",
    titleEn: "Post-harvest stubble management",
    bodyBn: "আগামী সপ্তাহে ধান কাটার পর খড় পোড়াবেন না — মাটিতে মিশিয়ে জৈব সার তৈরি করুন।",
    bodyEn: "Do not burn stubble after harvest next week — incorporate into soil for organic matter.",
    audienceBn: "ধান (বোরো) চাষি",
    audienceEn: "Rice (Boro) growers",
    audienceType: "crop",
    sentAt: daysFromNow(3),
    reachCount: 0,
    scheduled: true,
    scheduledFor: daysFromNow(3),
    priority: "normal",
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
    sessionType: "workshop",
    unionValue: "barkhada",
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
    sessionType: "field_visit",
    unionValue: "haripur",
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
    sessionType: "demo",
  },
  {
    id: "tr-4",
    titleBn: "আইপিএম — কীটপতঙ্গ ব্যবস্থাপনা",
    titleEn: "IPM — pest management demo",
    date: daysAgo(28),
    locationBn: "মিরপুর ইউনিয়ন মাঠ",
    locationEn: "Mirpur Union field",
    descriptionBn: "সমন্বিত কীটপতঙ্গ ব্যবস্থাপনা ও নিরাপদ স্প্রে প্রদর্শন।",
    descriptionEn: "Integrated pest management and safe spray demonstration.",
    invitedCount: 28,
    attendanceNotesBn: "২৪ জন উপস্থিত ছিলেন।",
    attendanceNotesEn: "24 attendees present.",
    past: true,
    sessionType: "demo",
    unionValue: "mirpur",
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

export const regionUnionOptions = regionUnions.filter((u) => u.value !== "all");

export const regionCropOptions: { bn: string; en: string; value: string }[] = [
  { bn: "ধান (বোরো)", en: "Rice (Boro)", value: "rice-boro" },
  { bn: "ধান (আমন)", en: "Rice (Aman)", value: "rice-aman" },
  { bn: "আলু", en: "Potato", value: "potato" },
  { bn: "টমেটো", en: "Tomato", value: "tomato" },
  { bn: "পেঁয়াজ", en: "Onion", value: "onion" },
  { bn: "ভুট্টা", en: "Corn", value: "corn" },
  { bn: "গম", en: "Wheat", value: "wheat" },
];

const ADDED_FARMERS_KEY = "agrisense-officer-added-farmers";
const ADDED_ANNOUNCEMENTS_KEY = "agrisense-officer-added-announcements";
const ADDED_TRAINING_KEY = "agrisense-officer-added-training";

export function buildAnnouncementAudience(
  audienceType: AnnouncementAudienceType,
  unionValue?: string,
  cropValue?: string
): { audienceBn: string; audienceEn: string } {
  if (audienceType === "all") {
    return { audienceBn: "সমগ্র এলাকা — সব কৃষক", audienceEn: "Entire region — all farmers" };
  }
  if (audienceType === "union" && unionValue) {
    const union = regionUnionOptions.find((u) => u.value === unionValue);
    if (union) {
      return {
        audienceBn: `${union.bn} — সব কৃষক`,
        audienceEn: `${union.en} — all farmers`,
      };
    }
  }
  if (audienceType === "crop" && cropValue) {
    const crop = regionCropOptions.find((c) => c.value === cropValue);
    if (crop) {
      return {
        audienceBn: `${crop.bn} চাষি`,
        audienceEn: `${crop.en} growers`,
      };
    }
  }
  return { audienceBn: "নির্দিষ্ট শ্রোতা", audienceEn: "Targeted audience" };
}

export function estimateAnnouncementReach(audienceType: AnnouncementAudienceType): number {
  if (audienceType === "all") return 142;
  if (audienceType === "union") return 48;
  return 32;
}

export function loadOfficerAnnouncements(): OfficerAnnouncement[] {
  if (typeof window === "undefined") return officerAnnouncements;
  try {
    const raw = sessionStorage.getItem(ADDED_ANNOUNCEMENTS_KEY);
    if (!raw) return officerAnnouncements;
    const added = JSON.parse(raw) as OfficerAnnouncement[];
    return [...added, ...officerAnnouncements].sort(
      (a, b) => new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime()
    );
  } catch {
    return officerAnnouncements;
  }
}

export function persistAddedAnnouncement(announcement: OfficerAnnouncement) {
  if (typeof window === "undefined") return;
  try {
    const raw = sessionStorage.getItem(ADDED_ANNOUNCEMENTS_KEY);
    const existing = raw ? (JSON.parse(raw) as OfficerAnnouncement[]) : [];
    sessionStorage.setItem(ADDED_ANNOUNCEMENTS_KEY, JSON.stringify([announcement, ...existing]));
  } catch {
    sessionStorage.setItem(ADDED_ANNOUNCEMENTS_KEY, JSON.stringify([announcement]));
  }
}

export function loadTrainingSessions(): TrainingSession[] {
  if (typeof window === "undefined") return trainingSessions;
  try {
    const raw = sessionStorage.getItem(ADDED_TRAINING_KEY);
    const merged = raw
      ? [...(JSON.parse(raw) as TrainingSession[]), ...trainingSessions]
      : trainingSessions;
    return merged.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch {
    return trainingSessions;
  }
}

export function persistAddedTrainingSession(session: TrainingSession) {
  if (typeof window === "undefined") return;
  try {
    const raw = sessionStorage.getItem(ADDED_TRAINING_KEY);
    const existing = raw ? (JSON.parse(raw) as TrainingSession[]) : [];
    sessionStorage.setItem(ADDED_TRAINING_KEY, JSON.stringify([session, ...existing]));
  } catch {
    sessionStorage.setItem(ADDED_TRAINING_KEY, JSON.stringify([session]));
  }
}

export const trainingSessionTypeOptions: {
  value: TrainingSessionType;
  bn: string;
  en: string;
}[] = [
  { value: "workshop", bn: "কর্মশালা", en: "Workshop" },
  { value: "field_visit", bn: "মাঠ পরিদর্শন", en: "Field visit" },
  { value: "demo", bn: "প্রদর্শনী", en: "Demo" },
];

export function trainingSessionTypeLabel(
  type: TrainingSessionType,
  lang: "bn" | "en"
): string {
  const opt = trainingSessionTypeOptions.find((o) => o.value === type);
  if (!opt) return type;
  return lang === "bn" ? opt.bn : opt.en;
}

export function loadRegionFarmers(): RegionFarmer[] {
  if (typeof window === "undefined") return regionFarmers;
  try {
    const raw = sessionStorage.getItem(ADDED_FARMERS_KEY);
    if (!raw) return regionFarmers;
    const added = JSON.parse(raw) as RegionFarmer[];
    return [...regionFarmers, ...added];
  } catch {
    return regionFarmers;
  }
}

export function persistAddedFarmer(farmer: RegionFarmer) {
  if (typeof window === "undefined") return;
  try {
    const raw = sessionStorage.getItem(ADDED_FARMERS_KEY);
    const existing = raw ? (JSON.parse(raw) as RegionFarmer[]) : [];
    sessionStorage.setItem(ADDED_FARMERS_KEY, JSON.stringify([...existing, farmer]));
  } catch {
    sessionStorage.setItem(ADDED_FARMERS_KEY, JSON.stringify([farmer]));
  }
}

export function regionFarmersToMapPins(farmers: RegionFarmer[]): RegionMapPin[] {
  return farmers.map((f) => ({
    id: f.id,
    farmNameBn: f.farmNameBn,
    farmNameEn: f.farmNameEn,
    healthStatus: f.healthStatus,
    lat: f.lat,
    lng: f.lng,
  }));
}

export const OFFICER_CHART_COLORS = ["#6B4226", "#3F8C5F", "#F4B942", "#8FD19E", "#C44536"];

export type DashboardPriorityKind = "verification" | "advisory" | "training" | "announcement";

export interface DashboardPriorityItem {
  id: string;
  kind: DashboardPriorityKind;
  titleBn: string;
  titleEn: string;
  metaBn: string;
  metaEn: string;
  href: string;
  urgent: boolean;
  sortAt: string;
}

export function buildDashboardPriorities(): DashboardPriorityItem[] {
  const items: DashboardPriorityItem[] = [];

  verificationQueue
    .filter((v) => v.status === "pending")
    .sort((a, b) => Number(b.urgent) - Number(a.urgent))
    .slice(0, 3)
    .forEach((v) => {
      items.push({
        id: `pv-${v.id}`,
        kind: "verification",
        titleBn: `${v.farmerNameBn} — ${v.diseaseName.bn}`,
        titleEn: `${v.farmerNameEn} — ${v.diseaseName.en}`,
        metaBn: v.urgent ? "জরুরি যাচাইকরণ" : "অপেক্ষমান যাচাইকরণ",
        metaEn: v.urgent ? "Urgent verification" : "Pending verification",
        href: "/officer/verification",
        urgent: v.urgent,
        sortAt: v.submittedAt,
      });
    });

  advisoryThreads
    .filter((thread) => isAdvisoryActive(thread.status) && thread.priority === "urgent")
    .slice(0, 2)
    .forEach((thread) => {
      items.push({
        id: `pa-${thread.id}`,
        kind: "advisory",
        titleBn: thread.subjectBn,
        titleEn: thread.subjectEn,
        metaBn: `${thread.farmerNameBn} — জরুরি পরামর্শ`,
        metaEn: `${thread.farmerNameEn} — urgent advisory`,
        href: "/officer/advisory",
        urgent: true,
        sortAt: thread.updatedAt,
      });
    });

  trainingSessions
    .filter((s) => !s.past)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 2)
    .forEach((session) => {
      const withinWeek = new Date(session.date).getTime() - Date.now() < 7 * 86400000;
      items.push({
        id: `pt-${session.id}`,
        kind: "training",
        titleBn: session.titleBn,
        titleEn: session.titleEn,
        metaBn: withinWeek ? "এই সপ্তাহে আসন্ন সেশন" : "আসন্ন প্রশিক্ষণ সেশন",
        metaEn: withinWeek ? "Upcoming session this week" : "Upcoming training session",
        href: "/officer/training",
        urgent: withinWeek,
        sortAt: session.date,
      });
    });

  officerAnnouncements
    .filter((a) => a.scheduled)
    .slice(0, 1)
    .forEach((ann) => {
      items.push({
        id: `pa-ann-${ann.id}`,
        kind: "announcement",
        titleBn: ann.titleBn,
        titleEn: ann.titleEn,
        metaBn: "নির্ধারিত ঘোষণা পাঠাতে হবে",
        metaEn: "Scheduled announcement to send",
        href: "/officer/announcements",
        urgent: false,
        sortAt: ann.scheduledFor ?? ann.sentAt,
      });
    });

  return items.sort((a, b) => {
    if (a.urgent !== b.urgent) return Number(b.urgent) - Number(a.urgent);
    return new Date(a.sortAt).getTime() - new Date(b.sortAt).getTime();
  });
}

export interface UnionHealthSnapshot {
  unionValue: string;
  unionBn: string;
  unionEn: string;
  total: number;
  critical: number;
  atRisk: number;
  healthy: number;
}

export function buildUnionHealthSnapshot(farmers: RegionFarmer[]): UnionHealthSnapshot[] {
  return regionUnionOptions
    .map((union) => {
      const inUnion = farmers.filter(
        (f) => f.unionBn === union.bn || f.unionEn === union.en
      );
      return {
        unionValue: union.value,
        unionBn: union.bn,
        unionEn: union.en,
        total: inUnion.length,
        critical: inUnion.filter((f) => f.healthStatus === "critical").length,
        atRisk: inUnion.filter((f) => f.healthStatus === "at_risk").length,
        healthy: inUnion.filter((f) => f.healthStatus === "healthy").length,
      };
    })
    .filter((u) => u.total > 0)
    .sort((a, b) => b.critical - a.critical || b.atRisk - a.atRisk);
}

export interface UpcomingScheduleItem {
  id: string;
  kind: "training" | "announcement";
  titleBn: string;
  titleEn: string;
  date: string;
  href: string;
  scheduled?: boolean;
}

export function buildUpcomingScheduleItems(): UpcomingScheduleItem[] {
  const training = trainingSessions
    .filter((s) => !s.past)
    .map((s) => ({
      id: `tr-${s.id}`,
      kind: "training" as const,
      titleBn: s.titleBn,
      titleEn: s.titleEn,
      date: s.date,
      href: "/officer/training",
    }));

  const announcements = officerAnnouncements
    .filter((a) => a.scheduled)
    .map((a) => ({
      id: `ann-${a.id}`,
      kind: "announcement" as const,
      titleBn: a.titleBn,
      titleEn: a.titleEn,
      date: a.scheduledFor ?? a.sentAt,
      href: "/officer/announcements",
      scheduled: true,
    }));

  return [...training, ...announcements].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
}

export function getOpenAdvisoryCount(): number {
  return advisoryThreads.filter((thread) => isAdvisoryActive(thread.status)).length;
}

export function getAdvisoryPreviewThreads(limit = 3) {
  return advisoryThreads
    .filter((thread) => isAdvisoryActive(thread.status))
    .sort((a, b) => {
      if (a.priority !== b.priority) {
        return a.priority === "urgent" ? -1 : 1;
      }
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    })
    .slice(0, limit);
}
