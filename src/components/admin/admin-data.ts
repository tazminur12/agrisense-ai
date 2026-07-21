import type {
  ListingModerationStatus,
  LogEventType,
  PlatformRole,
  ServiceStatus,
  SubscriptionPlan,
  TicketPriority,
  TicketStatus,
  UserStatus,
} from "@/types/admin";

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

function hoursAgo(n: number): string {
  const d = new Date();
  d.setHours(d.getHours() - n);
  return d.toISOString();
}

function dateOnly(daysBack: number): string {
  return daysAgo(daysBack).split("T")[0];
}

// ─── Platform stats ───────────────────────────────────────────────

export const platformStats = {
  totalUsers: 10847,
  activeFarms: 3291,
  mrr: 2847500,
  aiCallsToday: 1842,
  userGrowthPct: 12.4,
  farmGrowthPct: 8.1,
  mrrGrowthPct: 15.2,
  aiCallsGrowthPct: 22,
};

export const signupTrend = Array.from({ length: 30 }, (_, i) => {
  const day = 29 - i;
  return {
    date: dateOnly(day),
    signups: Math.floor(18 + Math.random() * 35 + (29 - day) * 0.5),
  };
});

import type { TranslationKey } from "@/lib/translations";

export const planDistribution: {
  plan: SubscriptionPlan;
  count: number;
  labelKey: TranslationKey;
}[] = [
  { plan: "free", count: 8420, labelKey: "admin.planFree" },
  { plan: "pro", count: 2105, labelKey: "admin.planPro" },
  { plan: "enterprise", count: 322, labelKey: "admin.planEnterprise" },
];

export const systemHealth: {
  service: string;
  status: ServiceStatus;
  latencyMs: number;
}[] = [
  { service: "Gemini API", status: "healthy", latencyMs: 420 },
  { service: "OpenWeather", status: "healthy", latencyMs: 180 },
  { service: "Supabase", status: "healthy", latencyMs: 45 },
];

export const recentActivity = [
  {
    id: "act-1",
    type: "signup" as const,
    titleBn: "নতুন নিবন্ধন: ফাতেমা বেগম",
    titleEn: "New signup: Fatema Begum",
    time: daysAgo(0),
  },
  {
    id: "act-2",
    type: "listing" as const,
    titleBn: "নতুন লিস্টিং: তাজা ধান (৫০ মণ)",
    titleEn: "New listing: Fresh Rice (50 mon)",
    time: daysAgo(0),
  },
  {
    id: "act-3",
    type: "ticket" as const,
    titleBn: "সাপোর্ট টিকিট: পেমেন্ট ব্যর্থ",
    titleEn: "Support ticket: Payment failed",
    time: daysAgo(0),
  },
  {
    id: "act-4",
    type: "signup" as const,
    titleBn: "নতুন নিবন্ধন: রহিম উদ্দিন",
    titleEn: "New signup: Rahim Uddin",
    time: daysAgo(1),
  },
  {
    id: "act-5",
    type: "listing" as const,
    titleBn: "রিপোর্ট করা লিস্টিং: টমেটো",
    titleEn: "Reported listing: Tomato",
    time: daysAgo(1),
  },
];

// ─── Users ────────────────────────────────────────────────────────

export interface AdminUserActivity {
  id: string;
  type: "login" | "disease" | "listing" | "ticket" | "payment";
  titleBn: string;
  titleEn: string;
  at: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: PlatformRole;
  plan: SubscriptionPlan;
  status: UserStatus;
  joinedAt: string;
  avatarInitials: string;
  farmCount: number;
  ticketCount: number;
  districtBn: string;
  districtEn: string;
  lastActiveAt: string;
  aiDetectionsUsed: number;
  marketplaceOrders: number;
}

export const adminUsers: AdminUser[] = [
  {
    id: "u1",
    name: "করিম উদ্দিন",
    email: "karim@example.com",
    phone: "01712345678",
    role: "farmer",
    plan: "free",
    status: "active",
    joinedAt: daysAgo(120),
    avatarInitials: "কু",
    farmCount: 2,
    ticketCount: 1,
    districtBn: "টাঙ্গাইল",
    districtEn: "Tangail",
    lastActiveAt: hoursAgo(4),
    aiDetectionsUsed: 24,
    marketplaceOrders: 3,
  },
  {
    id: "u2",
    name: "ফাতেমা বেগম",
    email: "fatema@example.com",
    phone: "01812345679",
    role: "farm_owner",
    plan: "pro",
    status: "active",
    joinedAt: daysAgo(45),
    avatarInitials: "ফব",
    farmCount: 5,
    ticketCount: 0,
    districtBn: "রাজশাহী",
    districtEn: "Rajshahi",
    lastActiveAt: hoursAgo(1),
    aiDetectionsUsed: 89,
    marketplaceOrders: 12,
  },
  {
    id: "u3",
    name: "আব্দুল মালেক",
    email: "malek@buyer.com",
    phone: "01912345680",
    role: "buyer",
    plan: "free",
    status: "active",
    joinedAt: daysAgo(30),
    avatarInitials: "আম",
    farmCount: 0,
    ticketCount: 2,
    districtBn: "ঢাকা",
    districtEn: "Dhaka",
    lastActiveAt: hoursAgo(12),
    aiDetectionsUsed: 0,
    marketplaceOrders: 8,
  },
  {
    id: "u4",
    name: "ড. সুমাইয়া আক্তার",
    email: "sumaiya@expert.com",
    phone: "01612345681",
    role: "expert",
    plan: "pro",
    status: "active",
    joinedAt: daysAgo(200),
    avatarInitials: "সা",
    farmCount: 0,
    ticketCount: 0,
    districtBn: "কুষ্টিয়া",
    districtEn: "Kushtia",
    lastActiveAt: hoursAgo(6),
    aiDetectionsUsed: 156,
    marketplaceOrders: 0,
  },
  {
    id: "u5",
    name: "AgroTech Ltd",
    email: "contact@agrotech.bd",
    phone: "01712345682",
    role: "company",
    plan: "enterprise",
    status: "active",
    joinedAt: daysAgo(365),
    avatarInitials: "AT",
    farmCount: 12,
    ticketCount: 3,
    districtBn: "ঢাকা",
    districtEn: "Dhaka",
    lastActiveAt: hoursAgo(2),
    aiDetectionsUsed: 420,
    marketplaceOrders: 45,
  },
  {
    id: "u6",
    name: "জামাল হোসেন",
    email: "jamal@example.com",
    phone: "01512345683",
    role: "farmer",
    plan: "free",
    status: "suspended",
    joinedAt: daysAgo(90),
    avatarInitials: "ঝ",
    farmCount: 1,
    ticketCount: 5,
    districtBn: "যশোর",
    districtEn: "Jashore",
    lastActiveAt: daysAgo(14),
    aiDetectionsUsed: 11,
    marketplaceOrders: 1,
  },
  {
    id: "u7",
    name: "নাসির উদ্দিন",
    email: "nasir@example.com",
    phone: "01312345684",
    role: "farmer",
    plan: "pro",
    status: "active",
    joinedAt: daysAgo(15),
    avatarInitials: "নু",
    farmCount: 3,
    ticketCount: 0,
    districtBn: "রংপুর",
    districtEn: "Rangpur",
    lastActiveAt: hoursAgo(3),
    aiDetectionsUsed: 42,
    marketplaceOrders: 5,
  },
  {
    id: "u8",
    name: "রোকসানা পারভীন",
    email: "roksana@example.com",
    phone: "01412345685",
    role: "buyer",
    plan: "free",
    status: "active",
    joinedAt: daysAgo(7),
    avatarInitials: "রপ",
    farmCount: 0,
    ticketCount: 1,
    districtBn: "চট্টগ্রাম",
    districtEn: "Chattogram",
    lastActiveAt: hoursAgo(8),
    aiDetectionsUsed: 0,
    marketplaceOrders: 4,
  },
];

export const adminUserActivities: Record<string, AdminUserActivity[]> = {
  u1: [
    { id: "ua1-1", type: "disease", titleBn: "ধান ব্লাস্ট শনাক্তকরণ", titleEn: "Rice blast detection", at: hoursAgo(4) },
    { id: "ua1-2", type: "login", titleBn: "অ্যাপে লগইন", titleEn: "App login", at: hoursAgo(4) },
    { id: "ua1-3", type: "listing", titleBn: "মার্কেটপ্লেসে ধান তালিকাভুক্ত", titleEn: "Listed rice on marketplace", at: daysAgo(2) },
  ],
  u2: [
    { id: "ua2-1", type: "payment", titleBn: "প্রো প্ল্যান নবায়ন", titleEn: "Pro plan renewed", at: daysAgo(1) },
    { id: "ua2-2", type: "disease", titleBn: "টমেটো রোগ স্ক্যান", titleEn: "Tomato disease scan", at: daysAgo(3) },
  ],
  u6: [
    { id: "ua6-1", type: "ticket", titleBn: "সাপোর্ট টিকিট খোলা", titleEn: "Support ticket opened", at: daysAgo(5) },
    { id: "ua6-2", type: "ticket", titleBn: "অ্যাকাউন্ট সাসপেন্ড নোটিশ", titleEn: "Account suspension notice", at: daysAgo(3) },
  ],
};

const ADMIN_USER_PATCHES_KEY = "agrisense-admin-user-patches";
const ADMIN_USER_DELETED_KEY = "agrisense-admin-user-deleted";

export function loadAdminUsers(): AdminUser[] {
  if (typeof window === "undefined") return adminUsers;
  try {
    const deletedRaw = sessionStorage.getItem(ADMIN_USER_DELETED_KEY);
    const deleted = deletedRaw ? (JSON.parse(deletedRaw) as string[]) : [];
    const patchesRaw = sessionStorage.getItem(ADMIN_USER_PATCHES_KEY);
    const patches = patchesRaw ? (JSON.parse(patchesRaw) as Record<string, Partial<AdminUser>>) : {};
    return adminUsers
      .filter((u) => !deleted.includes(u.id))
      .map((u) => ({ ...u, ...patches[u.id] }));
  } catch {
    return adminUsers;
  }
}

export function patchAdminUser(id: string, patch: Partial<AdminUser>) {
  if (typeof window === "undefined") return;
  try {
    const raw = sessionStorage.getItem(ADMIN_USER_PATCHES_KEY);
    const existing = raw ? (JSON.parse(raw) as Record<string, Partial<AdminUser>>) : {};
    sessionStorage.setItem(
      ADMIN_USER_PATCHES_KEY,
      JSON.stringify({ ...existing, [id]: { ...existing[id], ...patch } })
    );
  } catch {
    sessionStorage.setItem(ADMIN_USER_PATCHES_KEY, JSON.stringify({ [id]: patch }));
  }
}

export function deleteAdminUserFromStore(id: string) {
  if (typeof window === "undefined") return;
  try {
    const raw = sessionStorage.getItem(ADMIN_USER_DELETED_KEY);
    const existing = raw ? (JSON.parse(raw) as string[]) : [];
    if (!existing.includes(id)) {
      sessionStorage.setItem(ADMIN_USER_DELETED_KEY, JSON.stringify([...existing, id]));
    }
  } catch {
    sessionStorage.setItem(ADMIN_USER_DELETED_KEY, JSON.stringify([id]));
  }
}

export function getAdminUserById(id: string): AdminUser | undefined {
  return loadAdminUsers().find((u) => u.id === id);
}

export function getFarmsForUser(userId: string): AdminFarm[] {
  return adminFarms.filter((f) => f.ownerId === userId);
}

export function getActivitiesForUser(userId: string): AdminUserActivity[] {
  return adminUserActivities[userId] ?? [
    {
      id: `ua-${userId}-login`,
      type: "login",
      titleBn: "সাম্প্রতিক লগইন",
      titleEn: "Recent login",
      at: hoursAgo(24),
    },
  ];
}

// ─── Farms oversight ──────────────────────────────────────────────

export type FarmHealthStatus = "healthy" | "watch" | "alert";

export interface AdminFarmDiseaseReport {
  id: string;
  farmId: string;
  diseaseBn: string;
  diseaseEn: string;
  cropBn: string;
  cropEn: string;
  severity: "mild" | "moderate" | "severe";
  confidence: number;
  detectedAt: string;
  status: "open" | "resolved";
}

export interface AdminFarmActivity {
  id: string;
  type: "scan" | "planting" | "harvest" | "weather" | "irrigation";
  titleBn: string;
  titleEn: string;
  at: string;
}

export interface AdminFarm {
  id: string;
  ownerName: string;
  ownerId: string;
  name: string;
  location: string;
  landSize: number;
  landUnit: string;
  createdAt: string;
  diseaseReportCount: number;
  lat: number;
  lng: number;
  primaryCropBn: string;
  primaryCropEn: string;
  healthStatus: FarmHealthStatus;
  lastActivityAt: string;
  activeCropCount: number;
  unionBn: string;
  unionEn: string;
  soilTypeBn: string;
  soilTypeEn: string;
}

export const adminFarms: AdminFarm[] = [
  {
    id: "farm-1",
    ownerName: "করিম উদ্দিন",
    ownerId: "u1",
    name: "উত্তর মাঠ",
    location: "টাঙ্গাইল, ঢাকা",
    landSize: 5,
    landUnit: "bigha",
    createdAt: daysAgo(100),
    diseaseReportCount: 3,
    lat: 24.25,
    lng: 89.92,
    primaryCropBn: "ধান (ব্রি-২৮)",
    primaryCropEn: "Rice (BR-28)",
    healthStatus: "alert",
    lastActivityAt: hoursAgo(6),
    activeCropCount: 2,
    unionBn: "কালিহাতী",
    unionEn: "Kalihati",
    soilTypeBn: "দোআঁশ",
    soilTypeEn: "Loam",
  },
  {
    id: "farm-2",
    ownerName: "ফাতেমা বেগম",
    ownerId: "u2",
    name: "দক্ষিণ বাগান",
    location: "পুঠিয়া, রাজশাহী",
    landSize: 3,
    landUnit: "acre",
    createdAt: daysAgo(60),
    diseaseReportCount: 0,
    lat: 24.37,
    lng: 88.85,
    primaryCropBn: "আম",
    primaryCropEn: "Mango",
    healthStatus: "healthy",
    lastActivityAt: hoursAgo(2),
    activeCropCount: 1,
    unionBn: "পুঠিয়া",
    unionEn: "Puthia",
    soilTypeBn: "বেলে দোআঁশ",
    soilTypeEn: "Sandy loam",
  },
  {
    id: "farm-3",
    ownerName: "নাসির উদ্দিন",
    ownerId: "u7",
    name: "পশ্চিম প্লট",
    location: "দাকোপ, খুলনা",
    landSize: 2,
    landUnit: "hectare",
    createdAt: daysAgo(14),
    diseaseReportCount: 1,
    lat: 22.87,
    lng: 89.55,
    primaryCropBn: "পেঁয়াজ",
    primaryCropEn: "Onion",
    healthStatus: "watch",
    lastActivityAt: hoursAgo(12),
    activeCropCount: 1,
    unionBn: "দাকোপ",
    unionEn: "Dacope",
    soilTypeBn: "এঁটেল",
    soilTypeEn: "Clay",
  },
  {
    id: "farm-4",
    ownerName: "AgroTech Ltd",
    ownerId: "u5",
    name: "চাঁদপুর মাঠ",
    location: "চাঁদপুর",
    landSize: 20,
    landUnit: "acre",
    createdAt: daysAgo(300),
    diseaseReportCount: 8,
    lat: 23.22,
    lng: 90.67,
    primaryCropBn: "ভুট্টা",
    primaryCropEn: "Maize",
    healthStatus: "alert",
    lastActivityAt: hoursAgo(1),
    activeCropCount: 4,
    unionBn: "হাজীগঞ্জ",
    unionEn: "Hajiganj",
    soilTypeBn: "পলিমাটি",
    soilTypeEn: "Alluvial loam",
  },
  {
    id: "farm-5",
    ownerName: "করিম উদ্দিন",
    ownerId: "u1",
    name: "পূর্ব ধানক্ষেত",
    location: "ময়মনসিংহ",
    landSize: 8,
    landUnit: "bigha",
    createdAt: daysAgo(80),
    diseaseReportCount: 2,
    lat: 24.75,
    lng: 90.4,
    primaryCropBn: "ধান (ব্রি-৮৯)",
    primaryCropEn: "Rice (BR-89)",
    healthStatus: "watch",
    lastActivityAt: hoursAgo(18),
    activeCropCount: 1,
    unionBn: "ফুলবাড়ীয়া",
    unionEn: "Phulbaria",
    soilTypeBn: "দোআঁশ",
    soilTypeEn: "Loam",
  },
];

export const adminFarmDiseaseReports: AdminFarmDiseaseReport[] = [
  {
    id: "fdr-1",
    farmId: "farm-1",
    diseaseBn: "ধান ব্লাস্ট",
    diseaseEn: "Rice blast",
    cropBn: "ধান",
    cropEn: "Rice",
    severity: "moderate",
    confidence: 87,
    detectedAt: daysAgo(2),
    status: "open",
  },
  {
    id: "fdr-2",
    farmId: "farm-1",
    diseaseBn: "বাদামী দাগ",
    diseaseEn: "Brown spot",
    cropBn: "ধান",
    cropEn: "Rice",
    severity: "mild",
    confidence: 72,
    detectedAt: daysAgo(8),
    status: "resolved",
  },
  {
    id: "fdr-3",
    farmId: "farm-1",
    diseaseBn: "খোল পোড়া",
    diseaseEn: "Sheath blight",
    cropBn: "ধান",
    cropEn: "Rice",
    severity: "severe",
    confidence: 91,
    detectedAt: daysAgo(15),
    status: "open",
  },
  {
    id: "fdr-4",
    farmId: "farm-3",
    diseaseBn: "পেঁয়াজ পচা",
    diseaseEn: "Onion rot",
    cropBn: "পেঁয়াজ",
    cropEn: "Onion",
    severity: "moderate",
    confidence: 78,
    detectedAt: daysAgo(4),
    status: "open",
  },
  {
    id: "fdr-5",
    farmId: "farm-4",
    diseaseBn: "ভুট্টা রাস্ট",
    diseaseEn: "Maize rust",
    cropBn: "ভুট্টা",
    cropEn: "Maize",
    severity: "severe",
    confidence: 94,
    detectedAt: hoursAgo(8),
    status: "open",
  },
  {
    id: "fdr-6",
    farmId: "farm-5",
    diseaseBn: "ব্লাস্ট",
    diseaseEn: "Blast",
    cropBn: "ধান",
    cropEn: "Rice",
    severity: "mild",
    confidence: 68,
    detectedAt: daysAgo(6),
    status: "open",
  },
];

export const adminFarmActivities: Record<string, AdminFarmActivity[]> = {
  "farm-1": [
    { id: "fa1-1", type: "scan", titleBn: "এআই রোগ স্ক্যান সম্পন্ন", titleEn: "AI disease scan completed", at: hoursAgo(6) },
    { id: "fa1-2", type: "weather", titleBn: "ভারী বৃষ্টির সতর্কতা", titleEn: "Heavy rain alert", at: daysAgo(1) },
    { id: "fa1-3", type: "irrigation", titleBn: "সেচ সময়সূচি আপডেট", titleEn: "Irrigation schedule updated", at: daysAgo(3) },
  ],
  "farm-2": [
    { id: "fa2-1", type: "harvest", titleBn: "আম সংগ্রহ শুরু", titleEn: "Mango harvest started", at: hoursAgo(2) },
    { id: "fa2-2", type: "scan", titleBn: "স্বাস্থ্য পরীক্ষা — সব ঠিক", titleEn: "Health check — all clear", at: daysAgo(5) },
  ],
  "farm-4": [
    { id: "fa4-1", type: "scan", titleBn: "রাস্ট শনাক্ত — জরুরি পরামর্শ", titleEn: "Rust detected — urgent advisory", at: hoursAgo(1) },
    { id: "fa4-2", type: "planting", titleBn: "নতুন ভুট্টা চারা রোপণ", titleEn: "New maize seedlings planted", at: daysAgo(20) },
  ],
};

export function getAdminFarmById(id: string): AdminFarm | undefined {
  return adminFarms.find((f) => f.id === id);
}

export function getDiseaseReportsForFarm(farmId: string): AdminFarmDiseaseReport[] {
  return adminFarmDiseaseReports
    .filter((r) => r.farmId === farmId)
    .sort((a, b) => new Date(b.detectedAt).getTime() - new Date(a.detectedAt).getTime());
}

export function getActivitiesForFarm(farmId: string): AdminFarmActivity[] {
  return adminFarmActivities[farmId] ?? [
    {
      id: `fa-${farmId}-default`,
      type: "scan",
      titleBn: "সাম্প্রতিক খামার পরিদর্শন",
      titleEn: "Recent farm inspection",
      at: daysAgo(7),
    },
  ];
}

export function getUniqueFarmLocations(farms: AdminFarm[]): string[] {
  return [...new Set(farms.map((f) => f.location.split(",")[0]?.trim() ?? f.location))];
}

// ─── Marketplace moderation ───────────────────────────────────────

export interface AdminListingModerationLog {
  id: string;
  listingId: string;
  action: "submitted" | "flagged" | "approved" | "rejected" | "reviewed";
  noteBn: string;
  noteEn: string;
  at: string;
}

export interface AdminListing {
  id: string;
  productNameBn: string;
  productNameEn: string;
  descriptionBn: string;
  descriptionEn: string;
  sellerName: string;
  sellerId: string;
  price: number;
  unit: string;
  quantity: number;
  imageUrl: string;
  status: ListingModerationStatus;
  flagReason?: "spam" | "fake" | "wrong_price";
  submittedAt: string;
  lastUpdatedAt: string;
  locationBn: string;
  locationEn: string;
  categoryBn: string;
  categoryEn: string;
  reportCount: number;
  viewCount: number;
  inquiryCount: number;
  isOrganic: boolean;
}

export const adminListings: AdminListing[] = [
  {
    id: "lst-1",
    productNameBn: "তাজা ধান (ব্রি-২৮)",
    productNameEn: "Fresh Rice (BR-28)",
    descriptionBn: "সদ্য কাটা উচ্চমানের ব্রি-২৮ ধান। আর্দ্রতা কম, পরিষ্কার ও ভেজা মুক্ত।",
    descriptionEn: "Freshly harvested premium BR-28 rice. Low moisture, clean and dry.",
    sellerName: "করিম উদ্দিন",
    sellerId: "u1",
    price: 3200,
    unit: "mon",
    quantity: 120,
    imageUrl:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=400&fit=crop",
    status: "pending",
    submittedAt: hoursAgo(3),
    lastUpdatedAt: hoursAgo(3),
    locationBn: "টাঙ্গাইল",
    locationEn: "Tangail",
    categoryBn: "শস্য",
    categoryEn: "Grains",
    reportCount: 0,
    viewCount: 48,
    inquiryCount: 6,
    isOrganic: false,
  },
  {
    id: "lst-2",
    productNameBn: "জৈব টমেটো",
    productNameEn: "Organic Tomato",
    descriptionBn: "রাসায়নিক সার-বিষমুক্ত জৈব টমেটো। স্থানীয় বাজারে উচ্চ চাহিদা।",
    descriptionEn: "Chemical-free organic tomatoes with strong local demand.",
    sellerName: "ফাতেমা বেগম",
    sellerId: "u2",
    price: 45,
    unit: "kg",
    quantity: 500,
    imageUrl:
      "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600&h=400&fit=crop",
    status: "reported",
    flagReason: "wrong_price",
    submittedAt: daysAgo(1),
    lastUpdatedAt: hoursAgo(8),
    locationBn: "রাজশাহী",
    locationEn: "Rajshahi",
    categoryBn: "সবজি",
    categoryEn: "Vegetables",
    reportCount: 3,
    viewCount: 112,
    inquiryCount: 14,
    isOrganic: true,
  },
  {
    id: "lst-3",
    productNameBn: "পেঁয়াজ (দেশি)",
    productNameEn: "Local Onion",
    descriptionBn: "দেশি পেঁয়াজ — সরবরাহকারীর দাবি অনুযায়ী পাইকারি মূল্য।",
    descriptionEn: "Local onion listed at wholesale price per seller claim.",
    sellerName: "জামাল হোসেন",
    sellerId: "u6",
    price: 80,
    unit: "kg",
    quantity: 2000,
    imageUrl:
      "https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=600&h=400&fit=crop",
    status: "reported",
    flagReason: "spam",
    submittedAt: daysAgo(2),
    lastUpdatedAt: daysAgo(1),
    locationBn: "যশোর",
    locationEn: "Jashore",
    categoryBn: "সবজি",
    categoryEn: "Vegetables",
    reportCount: 7,
    viewCount: 89,
    inquiryCount: 2,
    isOrganic: false,
  },
  {
    id: "lst-4",
    productNameBn: "মিষ্টি কুমড়া",
    productNameEn: "Sweet Pumpkin",
    descriptionBn: "তাজা মিষ্টি কুমড়া, সরাসরি খামার থেকে সংগ্রহ।",
    descriptionEn: "Fresh sweet pumpkin harvested directly from the farm.",
    sellerName: "নাসির উদ্দিন",
    sellerId: "u7",
    price: 35,
    unit: "kg",
    quantity: 800,
    imageUrl:
      "https://images.unsplash.com/photo-1570586437263-78eee49c8ccb?w=600&h=400&fit=crop",
    status: "approved",
    submittedAt: daysAgo(5),
    lastUpdatedAt: daysAgo(4),
    locationBn: "রংপুর",
    locationEn: "Rangpur",
    categoryBn: "সবজি",
    categoryEn: "Vegetables",
    reportCount: 0,
    viewCount: 234,
    inquiryCount: 31,
    isOrganic: false,
  },
  {
    id: "lst-5",
    productNameBn: "আম (হিমসাগর)",
    productNameEn: "Mango (Himsagar)",
    descriptionBn: "চাঁপাইনবাবগঞ্জের বিখ্যাত হিমসাগর আম — প্রাক-অর্ডার চলছে।",
    descriptionEn: "Famous Himsagar mangoes from Chapainawabganj — pre-orders open.",
    sellerName: "AgroTech Ltd",
    sellerId: "u5",
    price: 180,
    unit: "kg",
    quantity: 1500,
    imageUrl:
      "https://images.unsplash.com/photo-1553279768-8650a0685f6f?w=600&h=400&fit=crop",
    status: "pending",
    submittedAt: hoursAgo(12),
    lastUpdatedAt: hoursAgo(12),
    locationBn: "চাঁপাইনবাবগঞ্জ",
    locationEn: "Chapainawabganj",
    categoryBn: "ফল",
    categoryEn: "Fruits",
    reportCount: 0,
    viewCount: 67,
    inquiryCount: 22,
    isOrganic: true,
  },
  {
    id: "lst-6",
    productNameBn: "ভুট্টা (হাইব্রিড)",
    productNameEn: "Hybrid Maize",
    descriptionBn: "উচ্চ ফলনশীল হাইব্রিড ভুট্টা — ছবি ও বাস্তব পণ্য মিলছে না বলে রিপোর্ট।",
    descriptionEn: "High-yield hybrid maize — reported for photo mismatch.",
    sellerName: "রোকসানা পারভীন",
    sellerId: "u8",
    price: 28,
    unit: "kg",
    quantity: 3000,
    imageUrl:
      "https://images.unsplash.com/photo-1551754655-cd27e38d1686?w=600&h=400&fit=crop",
    status: "reported",
    flagReason: "fake",
    submittedAt: daysAgo(3),
    lastUpdatedAt: daysAgo(2),
    locationBn: "চট্টগ্রাম",
    locationEn: "Chattogram",
    categoryBn: "শস্য",
    categoryEn: "Grains",
    reportCount: 5,
    viewCount: 156,
    inquiryCount: 8,
    isOrganic: false,
  },
  {
    id: "lst-7",
    productNameBn: "তিল (স্থানীয়)",
    productNameEn: "Local Sesame",
    descriptionBn: "খাঁটি স্থানীয় তিল, তেল বের করার জন্য উপযুক্ত।",
    descriptionEn: "Pure local sesame suitable for oil extraction.",
    sellerName: "আব্দুল মালেক",
    sellerId: "u3",
    price: 220,
    unit: "kg",
    quantity: 400,
    imageUrl:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=400&fit=crop",
    status: "approved",
    submittedAt: daysAgo(10),
    lastUpdatedAt: daysAgo(8),
    locationBn: "ঢাকা",
    locationEn: "Dhaka",
    categoryBn: "তেলবীজ",
    categoryEn: "Oilseed",
    reportCount: 0,
    viewCount: 98,
    inquiryCount: 11,
    isOrganic: false,
  },
  {
    id: "lst-8",
    productNameBn: "লেবু (কাগজি)",
    productNameEn: "Kagzi Lemon",
    descriptionBn: "তাজা কাগজি লেবু — মান যাচাইয়ের জন্য অপেক্ষমান।",
    descriptionEn: "Fresh kagzi lemons awaiting quality review.",
    sellerName: "ফাতেমা বেগম",
    sellerId: "u2",
    price: 90,
    unit: "kg",
    quantity: 600,
    imageUrl:
      "https://images.unsplash.com/photo-1590502593747-0033f5a81032?w=600&h=400&fit=crop",
    status: "pending",
    submittedAt: hoursAgo(6),
    lastUpdatedAt: hoursAgo(6),
    locationBn: "রাজশাহী",
    locationEn: "Rajshahi",
    categoryBn: "ফল",
    categoryEn: "Fruits",
    reportCount: 0,
    viewCount: 34,
    inquiryCount: 5,
    isOrganic: true,
  },
];

export const adminListingModerationLogs: AdminListingModerationLog[] = [
  {
    id: "ml-1",
    listingId: "lst-2",
    action: "submitted",
    noteBn: "বিক্রেতা লিস্টিং জমা দিয়েছেন",
    noteEn: "Seller submitted listing",
    at: daysAgo(1),
  },
  {
    id: "ml-2",
    listingId: "lst-2",
    action: "flagged",
    noteBn: "৩ জন ব্যবহারকারী ভুল মূল্য রিপোর্ট করেছেন",
    noteEn: "3 users reported wrong price",
    at: hoursAgo(8),
  },
  {
    id: "ml-3",
    listingId: "lst-3",
    action: "flagged",
    noteBn: "স্প্যাম সন্দেহ — একই পণ্য ৪ বার পোস্ট",
    noteEn: "Spam suspected — same product posted 4 times",
    at: daysAgo(1),
  },
  {
    id: "ml-4",
    listingId: "lst-4",
    action: "approved",
    noteBn: "মডারেটর অনুমোদন করেছেন",
    noteEn: "Moderator approved listing",
    at: daysAgo(4),
  },
  {
    id: "ml-6",
    listingId: "lst-6",
    action: "flagged",
    noteBn: "ছবি ও পণ্য মিলছে না — ৫টি রিপোর্ট",
    noteEn: "Photo mismatch — 5 reports",
    at: daysAgo(2),
  },
];

const ADMIN_LISTING_PATCHES_KEY = "agrisense-admin-listing-patches";

export function loadAdminListings(): AdminListing[] {
  if (typeof window === "undefined") return adminListings;
  try {
    const raw = sessionStorage.getItem(ADMIN_LISTING_PATCHES_KEY);
    const patches = raw ? (JSON.parse(raw) as Record<string, Partial<AdminListing>>) : {};
    return adminListings.map((l) => ({ ...l, ...patches[l.id] }));
  } catch {
    return adminListings;
  }
}

export function patchAdminListing(id: string, patch: Partial<AdminListing>) {
  if (typeof window === "undefined") return;
  try {
    const raw = sessionStorage.getItem(ADMIN_LISTING_PATCHES_KEY);
    const existing = raw ? (JSON.parse(raw) as Record<string, Partial<AdminListing>>) : {};
    sessionStorage.setItem(
      ADMIN_LISTING_PATCHES_KEY,
      JSON.stringify({ ...existing, [id]: { ...existing[id], ...patch } })
    );
  } catch {
    sessionStorage.setItem(ADMIN_LISTING_PATCHES_KEY, JSON.stringify({ [id]: patch }));
  }
}

export function getAdminListingById(id: string): AdminListing | undefined {
  return loadAdminListings().find((l) => l.id === id);
}

export function getModerationLogForListing(listingId: string): AdminListingModerationLog[] {
  return adminListingModerationLogs
    .filter((log) => log.listingId === listingId)
    .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());
}

export function getListingCategories(listings: AdminListing[]): string[] {
  return [...new Set(listings.map((l) => l.categoryEn))];
}

// ─── AI Performance ───────────────────────────────────────────────

export const AI_CHART_COLORS = ["#1B4D3E", "#3F8C5F", "#8FD19E", "#F4B942", "#6B4226"] as const;

export const aiFeedbackTrend = Array.from({ length: 30 }, (_, i) => ({
  date: dateOnly(29 - i),
  thumbsUp: 72 + (i % 7) * 2,
  thumbsDown: 5 + (i % 4),
}));

export const aiDailyApiUsage = Array.from({ length: 30 }, (_, i) => ({
  date: dateOnly(29 - i),
  calls: 1100 + i * 28 + (i % 5) * 65,
  cost: 1650 + i * 42 + (i % 3) * 90,
}));

export const aiEndpointBreakdown = [
  {
    key: "disease",
    labelBn: "রোগ শনাক্ত",
    labelEn: "Disease detection",
    pct: 58,
    calls: 24853,
  },
  {
    key: "chat",
    labelBn: "চ্যাট সহকারী",
    labelEn: "Chat assistant",
    pct: 32,
    calls: 13712,
  },
  {
    key: "weather",
    labelBn: "আবহাওয়া",
    labelEn: "Weather AI",
    pct: 10,
    calls: 4285,
  },
] as const;

export const aiModelMetrics = {
  avgConfidence: 84.2,
  avgResponseMs: 1240,
  satisfactionRate: 88,
  detectionsToday: 412,
  lowConfidenceCount: 4,
};

export const topDiseases = [
  { nameBn: "ধানের ব্লাস্ট", nameEn: "Rice Blast", count: 342 },
  { nameBn: "পাতার হলুদ দাগ", nameEn: "Leaf Yellow Spot", count: 218 },
  { nameBn: "টমেটোর আর্লি ব্লাইট", nameEn: "Tomato Early Blight", count: 156 },
  { nameBn: "পেঁয়াজের পার্পল ব্লচ", nameEn: "Onion Purple Blotch", count: 98 },
  { nameBn: "গমের রাস্ট", nameEn: "Wheat Rust", count: 74 },
];

export const chatCategories = [
  { categoryBn: "রোগ ও পোকা", categoryEn: "Disease & Pests", count: 1240, satisfaction: 87 },
  { categoryBn: "সার ও সেচ", categoryEn: "Fertilizer & Irrigation", count: 890, satisfaction: 91 },
  { categoryBn: "ফসল নির্বাচন", categoryEn: "Crop Selection", count: 654, satisfaction: 85 },
  { categoryBn: "আবহাওয়া", categoryEn: "Weather", count: 432, satisfaction: 93 },
];

export const apiUsage = {
  callsToday: 1842,
  callsMonth: 42850,
  estimatedCostMonth: 64275,
  currency: "BDT",
};

export interface AdminLowConfidenceItem {
  id: string;
  diseaseBn: string;
  diseaseEn: string;
  confidence: number;
  cropBn: string;
  cropEn: string;
  date: string;
  userId: string;
  userName: string;
  status: "pending" | "escalated";
}

export const lowConfidenceQueue: AdminLowConfidenceItem[] = [
  {
    id: "lc-1",
    diseaseBn: "অজানা পাতার দাগ",
    diseaseEn: "Unknown leaf spot",
    confidence: 42,
    cropBn: "ধান",
    cropEn: "Rice",
    date: hoursAgo(2),
    userId: "u1",
    userName: "করিম উদ্দিন",
    status: "pending",
  },
  {
    id: "lc-2",
    diseaseBn: "সম্ভাব্য ছত্রাক সংক্রমণ",
    diseaseEn: "Possible fungal infection",
    confidence: 38,
    cropBn: "টমেটো",
    cropEn: "Tomato",
    date: hoursAgo(8),
    userId: "u2",
    userName: "ফাতেমা বেগম",
    status: "escalated",
  },
  {
    id: "lc-3",
    diseaseBn: "অস্পষ্ট পোড়া দাগ",
    diseaseEn: "Unclear blight pattern",
    confidence: 45,
    cropBn: "পেঁয়াজ",
    cropEn: "Onion",
    date: daysAgo(1),
    userId: "u7",
    userName: "নাসির উদ্দিন",
    status: "pending",
  },
  {
    id: "lc-4",
    diseaseBn: "সম্ভাব্য পোকা ক্ষতি",
    diseaseEn: "Possible pest damage",
    confidence: 36,
    cropBn: "ভুট্টা",
    cropEn: "Maize",
    date: daysAgo(2),
    userId: "u8",
    userName: "রোকসানা পারভীন",
    status: "pending",
  },
];

// ─── Billing ──────────────────────────────────────────────────────

export const BILLING_CHART_COLORS = ["#1B4D3E", "#3F8C5F", "#F4B942", "#6B4226"] as const;

export const billingSummary = {
  mrr: 2847500,
  arr: 34170000,
  activePaid: 2427,
  failedPayments: 12,
  churnRate: 2.1,
  avgRevenuePerUser: 1172,
  collectionRate: 97.4,
};

export const billingRevenueTrend = Array.from({ length: 30 }, (_, i) => ({
  date: dateOnly(29 - i),
  mrr: 82000 + i * 850 + (i % 4) * 1200,
  newSubs: 12 + (i % 6),
}));

export const billingPlanDistribution = [
  { plan: "free" as SubscriptionPlan, count: 8420, revenue: 0 },
  { plan: "pro" as SubscriptionPlan, count: 2189, revenue: 2187111 },
  { plan: "enterprise" as SubscriptionPlan, count: 238, revenue: 660389 },
];

export interface AdminSubscription {
  id: string;
  userName: string;
  userId: string;
  plan: SubscriptionPlan;
  amount: number;
  nextBilling: string;
  startedAt: string;
  status: "active" | "failed" | "cancelled";
  paymentMethod: "bkash" | "nagad" | "card" | "bank";
}

export const adminSubscriptions: AdminSubscription[] = [
  {
    id: "sub-1",
    userName: "ফাতেমা বেগম",
    userId: "u2",
    plan: "pro",
    amount: 999,
    nextBilling: dateOnly(-15),
    startedAt: daysAgo(180),
    status: "active",
    paymentMethod: "bkash",
  },
  {
    id: "sub-2",
    userName: "AgroTech Ltd",
    userId: "u5",
    plan: "enterprise",
    amount: 9999,
    nextBilling: dateOnly(-20),
    startedAt: daysAgo(365),
    status: "active",
    paymentMethod: "bank",
  },
  {
    id: "sub-3",
    userName: "জামাল হোসেন",
    userId: "u6",
    plan: "pro",
    amount: 999,
    nextBilling: dateOnly(-2),
    startedAt: daysAgo(90),
    status: "failed",
    paymentMethod: "card",
  },
  {
    id: "sub-4",
    userName: "নাসির উদ্দিন",
    userId: "u7",
    plan: "pro",
    amount: 999,
    nextBilling: dateOnly(-8),
    startedAt: daysAgo(45),
    status: "active",
    paymentMethod: "nagad",
  },
  {
    id: "sub-5",
    userName: "করিম উদ্দিন",
    userId: "u1",
    plan: "free",
    amount: 0,
    nextBilling: dateOnly(30),
    startedAt: daysAgo(120),
    status: "active",
    paymentMethod: "bkash",
  },
  {
    id: "sub-6",
    userName: "রোকসানা পারভীন",
    userId: "u8",
    plan: "pro",
    amount: 999,
    nextBilling: dateOnly(-1),
    startedAt: daysAgo(30),
    status: "failed",
    paymentMethod: "card",
  },
  {
    id: "sub-7",
    userName: "ড. সুমাইয়া আক্তার",
    userId: "u4",
    plan: "pro",
    amount: 999,
    nextBilling: dateOnly(-12),
    startedAt: daysAgo(200),
    status: "active",
    paymentMethod: "bkash",
  },
  {
    id: "sub-8",
    userName: "আব্দুল মালেক",
    userId: "u3",
    plan: "free",
    amount: 0,
    nextBilling: dateOnly(60),
    startedAt: daysAgo(60),
    status: "cancelled",
    paymentMethod: "nagad",
  },
];

export interface AdminFailedPayment {
  id: string;
  userName: string;
  userId: string;
  amount: number;
  plan: SubscriptionPlan;
  failedAt: string;
  reasonBn: string;
  reasonEn: string;
  retryCount: number;
}

export const failedPayments: AdminFailedPayment[] = [
  {
    id: "fp-1",
    userName: "জামাল হোসেন",
    userId: "u6",
    amount: 999,
    plan: "pro",
    failedAt: daysAgo(2),
    reasonBn: "অপর্যাপ্ত ব্যালেন্স",
    reasonEn: "Insufficient funds",
    retryCount: 2,
  },
  {
    id: "fp-2",
    userName: "রোকসানা পারভীন",
    userId: "u8",
    amount: 999,
    plan: "pro",
    failedAt: daysAgo(5),
    reasonBn: "কার্ড মেয়াদোত্তীর্ণ",
    reasonEn: "Card expired",
    retryCount: 1,
  },
  {
    id: "fp-3",
    userName: "AgroTech Ltd",
    userId: "u5",
    amount: 9999,
    plan: "enterprise",
    failedAt: daysAgo(1),
    reasonBn: "ব্যাংক যাচাইকরণ ব্যর্থ",
    reasonEn: "Bank verification failed",
    retryCount: 0,
  },
];

export interface AdminPromoCode {
  id: string;
  code: string;
  discount: number;
  active: boolean;
  uses: number;
  maxUses: number;
  expiresAt: string;
  labelBn: string;
  labelEn: string;
  createdAt: string;
}

export const promoCodes: AdminPromoCode[] = [
  {
    id: "pc-1",
    code: "KRISHI2026",
    discount: 20,
    active: true,
    uses: 145,
    maxUses: 500,
    expiresAt: dateOnly(-90),
    labelBn: "নববর্ষ অফার",
    labelEn: "New Year offer",
    createdAt: daysAgo(120),
  },
  {
    id: "pc-2",
    code: "BORO50",
    discount: 50,
    active: true,
    uses: 32,
    maxUses: 100,
    expiresAt: dateOnly(-30),
    labelBn: "বোরো মৌসুম",
    labelEn: "Boro season",
    createdAt: daysAgo(45),
  },
  {
    id: "pc-3",
    code: "LAUNCH100",
    discount: 100,
    active: false,
    uses: 500,
    maxUses: 500,
    expiresAt: daysAgo(60),
    labelBn: "লঞ্চ ক্যাম্পেইন",
    labelEn: "Launch campaign",
    createdAt: daysAgo(200),
  },
];

export interface AdminPlanChangeLog {
  id: string;
  userName: string;
  userId: string;
  from: SubscriptionPlan;
  to: SubscriptionPlan;
  date: string;
}

export const planChangeLog: AdminPlanChangeLog[] = [
  {
    id: "pcl-1",
    userName: "নাসির উদ্দিন",
    userId: "u7",
    from: "free",
    to: "pro",
    date: daysAgo(10),
  },
  {
    id: "pcl-2",
    userName: "ফাতেমা বেগম",
    userId: "u2",
    from: "pro",
    to: "enterprise",
    date: daysAgo(30),
  },
  {
    id: "pcl-3",
    userName: "আব্দুল মালেক",
    userId: "u3",
    from: "pro",
    to: "free",
    date: daysAgo(14),
  },
  {
    id: "pcl-4",
    userName: "করিম উদ্দিন",
    userId: "u1",
    from: "free",
    to: "pro",
    date: daysAgo(45),
  },
];

const ADMIN_PROMO_PATCHES_KEY = "agrisense-admin-promo-patches";

export function patchPromoCode(id: string, patch: Partial<AdminPromoCode>) {
  if (typeof window === "undefined") return;
  try {
    const raw = sessionStorage.getItem(ADMIN_PROMO_PATCHES_KEY);
    const existing = raw ? (JSON.parse(raw) as Record<string, Partial<AdminPromoCode>>) : {};
    sessionStorage.setItem(
      ADMIN_PROMO_PATCHES_KEY,
      JSON.stringify({ ...existing, [id]: { ...existing[id], ...patch } })
    );
  } catch {
    sessionStorage.setItem(ADMIN_PROMO_PATCHES_KEY, JSON.stringify({ [id]: patch }));
  }
}

export interface AdminPromoRedemption {
  id: string;
  promoId: string;
  userId: string;
  userName: string;
  plan: SubscriptionPlan;
  amountSaved: number;
  redeemedAt: string;
}

export const adminPromoRedemptions: AdminPromoRedemption[] = [
  { id: "pr-1", promoId: "pc-1", userId: "u7", userName: "নাসির উদ্দিন", plan: "pro", amountSaved: 200, redeemedAt: daysAgo(2) },
  { id: "pr-2", promoId: "pc-1", userId: "u2", userName: "ফাতেমা বেগম", plan: "pro", amountSaved: 200, redeemedAt: daysAgo(5) },
  { id: "pr-3", promoId: "pc-1", userId: "u1", userName: "করিম উদ্দিন", plan: "pro", amountSaved: 200, redeemedAt: daysAgo(8) },
  { id: "pr-4", promoId: "pc-2", userId: "u4", userName: "ড. সুমাইয়া আক্তার", plan: "pro", amountSaved: 500, redeemedAt: daysAgo(3) },
  { id: "pr-5", promoId: "pc-2", userId: "u7", userName: "নাসির উদ্দিন", plan: "pro", amountSaved: 500, redeemedAt: daysAgo(12) },
  { id: "pr-6", promoId: "pc-3", userId: "u3", userName: "আব্দুল মালেক", plan: "pro", amountSaved: 999, redeemedAt: daysAgo(90) },
];

const ADMIN_PROMO_CREATED_KEY = "agrisense-admin-promo-created";

export function loadPromoCodes(): AdminPromoCode[] {
  const base = [...promoCodes];
  if (typeof window === "undefined") return base;
  try {
    const patchesRaw = sessionStorage.getItem(ADMIN_PROMO_PATCHES_KEY);
    const patches = patchesRaw ? (JSON.parse(patchesRaw) as Record<string, Partial<AdminPromoCode>>) : {};
    const createdRaw = sessionStorage.getItem(ADMIN_PROMO_CREATED_KEY);
    const created = createdRaw ? (JSON.parse(createdRaw) as AdminPromoCode[]) : [];
    return [...base, ...created].map((c) => ({ ...c, ...patches[c.id] }));
  } catch {
    return base;
  }
}

export function getAdminPromoById(id: string): AdminPromoCode | undefined {
  return loadPromoCodes().find((c) => c.id === id);
}

export function getRedemptionsForPromo(promoId: string): AdminPromoRedemption[] {
  return adminPromoRedemptions
    .filter((r) => r.promoId === promoId)
    .sort((a, b) => new Date(b.redeemedAt).getTime() - new Date(a.redeemedAt).getTime());
}

export function createAdminPromoCode(
  input: Omit<AdminPromoCode, "id" | "uses" | "createdAt"> & { uses?: number }
): AdminPromoCode {
  const promo: AdminPromoCode = {
    ...input,
    id: `pc-${Date.now()}`,
    uses: input.uses ?? 0,
    createdAt: new Date().toISOString(),
  };
  if (typeof window !== "undefined") {
    try {
      const raw = sessionStorage.getItem(ADMIN_PROMO_CREATED_KEY);
      const existing = raw ? (JSON.parse(raw) as AdminPromoCode[]) : [];
      sessionStorage.setItem(ADMIN_PROMO_CREATED_KEY, JSON.stringify([...existing, promo]));
    } catch {
      sessionStorage.setItem(ADMIN_PROMO_CREATED_KEY, JSON.stringify([promo]));
    }
  }
  return promo;
}

// ─── Support tickets ──────────────────────────────────────────────

export interface AdminTicketMessage {
  id: string;
  from: "user" | "admin";
  text: string;
  at: string;
  authorName?: string;
}

export interface AdminTicket {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPlan: SubscriptionPlan;
  districtBn: string;
  districtEn: string;
  subject: string;
  subjectEn: string;
  category: "billing" | "ai" | "marketplace" | "general";
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: string;
  updatedAt: string;
  assignee?: string;
  messages: AdminTicketMessage[];
}

export interface AdminTicketActivity {
  id: string;
  ticketId: string;
  type: "created" | "assigned" | "status" | "reply";
  labelBn: string;
  labelEn: string;
  at: string;
  actor?: string;
}

const rawAdminTickets: Omit<
  AdminTicket,
  "userEmail" | "userPlan" | "districtBn" | "districtEn" | "updatedAt"
>[] = [
  {
    id: "tkt-1",
    userId: "u6",
    userName: "জামাল হোসেন",
    subject: "পেমেন্ট ব্যর্থ হয়েছে",
    subjectEn: "Payment failed",
    category: "billing",
    priority: "urgent",
    status: "open",
    createdAt: daysAgo(0),
    messages: [
      {
        id: "m1",
        from: "user",
        text: "আমার Pro প্ল্যান পেমেন্ট ব্যর্থ হয়েছে কিন্তু টাকা কেটে গেছে।",
        at: daysAgo(0),
      },
    ],
  },
  {
    id: "tkt-2",
    userId: "u1",
    userName: "করিম উদ্দিন",
    subject: "রোগ শনাক্তকরণ ভুল ফলাফল",
    subjectEn: "Incorrect disease detection result",
    category: "ai",
    priority: "normal",
    status: "in_progress",
    createdAt: daysAgo(1),
    assignee: "Admin Team",
    messages: [
      {
        id: "m2",
        from: "user",
        text: "AI ভুল রোগ দেখিয়েছে, আসলে পোকার আক্রমণ।",
        at: daysAgo(1),
      },
      {
        id: "m3",
        from: "admin",
        text: "আমরা আপনার রিপোর্ট পর্যালোচনা করছি। ২৪ ঘণ্টার মধ্যে জানাব।",
        at: daysAgo(0),
        authorName: "Admin Team",
      },
    ],
  },
  {
    id: "tkt-3",
    userId: "u3",
    userName: "আব্দুল মালেক",
    subject: "মার্কেটপ্লেসে যোগাযোগ করতে পারছি না",
    subjectEn: "Cannot contact seller on marketplace",
    category: "marketplace",
    priority: "low",
    status: "resolved",
    createdAt: daysAgo(5),
    assignee: "Support Lead",
    messages: [
      {
        id: "m4",
        from: "user",
        text: "বিক্রেতার ফোন নম্বর দেখা যাচ্ছে না।",
        at: daysAgo(5),
      },
      {
        id: "m5",
        from: "admin",
        text: "সমস্যা সমাধান করা হয়েছে। আবার চেষ্টা করুন।",
        at: daysAgo(4),
        authorName: "Support Lead",
      },
    ],
  },
  {
    id: "tkt-4",
    userId: "u2",
    userName: "ফাতেমা বেগম",
    subject: "আবহাওয়া সতর্কতা ইমেইল পাচ্ছি না",
    subjectEn: "Not receiving weather alert emails",
    category: "general",
    priority: "normal",
    status: "open",
    createdAt: hoursAgo(6),
    messages: [
      {
        id: "m6",
        from: "user",
        text: "নোটিফিকেশন চালু আছে কিন্তু ইমেইল আসছে না।",
        at: hoursAgo(6),
      },
    ],
  },
  {
    id: "tkt-5",
    userId: "u7",
    userName: "নাসির উদ্দিন",
    subject: "খামার ড্যাশবোর্ড লোড হচ্ছে না",
    subjectEn: "Farm dashboard not loading",
    category: "general",
    priority: "urgent",
    status: "in_progress",
    createdAt: daysAgo(2),
    assignee: "Support Lead",
    messages: [
      {
        id: "m7",
        from: "user",
        text: "গত ২ দিন ধরে খামার পেজ খুললে সাদা স্ক্রিন দেখাচ্ছে।",
        at: daysAgo(2),
      },
      {
        id: "m8",
        from: "admin",
        text: "আমরা ইস্যুটি রিপ্রোডিউস করেছি। ডেভ টিম কাজ করছে।",
        at: daysAgo(1),
        authorName: "Support Lead",
      },
    ],
  },
  {
    id: "tkt-6",
    userId: "u5",
    userName: "AgroTech Ltd",
    subject: "Pro প্ল্যানে আপগ্রেড করতে সমস্যা",
    subjectEn: "Unable to upgrade to Pro plan",
    category: "billing",
    priority: "normal",
    status: "open",
    createdAt: daysAgo(3),
    messages: [
      {
        id: "m9",
        from: "user",
        text: "আপগ্রেড বাটনে ক্লিক করলে পেজ রিফ্রেশ হয়ে যায়।",
        at: daysAgo(3),
      },
    ],
  },
  {
    id: "tkt-7",
    userId: "u7",
    userName: "নাসির উদ্দিন",
    subject: "ছবি আপলোড বারবার ব্যর্থ",
    subjectEn: "Image upload keeps failing",
    category: "ai",
    priority: "low",
    status: "resolved",
    createdAt: daysAgo(8),
    assignee: "Admin Team",
    messages: [
      {
        id: "m10",
        from: "user",
        text: "রোগ শনাক্তকরণে ছবি আপলোড করতে পারছি না।",
        at: daysAgo(8),
      },
      {
        id: "m11",
        from: "admin",
        text: "ফাইল সাইজ ৫MB-এর নিচে রাখুন। সমস্যা সমাধান হয়েছে।",
        at: daysAgo(7),
        authorName: "Admin Team",
      },
    ],
  },
  {
    id: "tkt-8",
    userId: "u4",
    userName: "ড. সুমাইয়া আক্তার",
    subject: "এআই চ্যাট উত্তর দেরিতে আসে",
    subjectEn: "AI chat responses are slow",
    category: "ai",
    priority: "normal",
    status: "open",
    createdAt: hoursAgo(18),
    messages: [
      {
        id: "m12",
        from: "user",
        text: "ক্ষেতে ব্যবহার করার সময় চ্যাট ৩০+ সেকেন্ড লোড হয়।",
        at: hoursAgo(18),
      },
    ],
  },
];

function enrichTicket(
  ticket: Omit<
    AdminTicket,
    "userEmail" | "userPlan" | "districtBn" | "districtEn" | "updatedAt"
  >
): AdminTicket {
  const user = adminUsers.find((u) => u.id === ticket.userId);
  const lastMsg = ticket.messages[ticket.messages.length - 1];
  return {
    ...ticket,
    userEmail: user?.email ?? "unknown@example.com",
    userPlan: user?.plan ?? "free",
    districtBn: user?.districtBn ?? "",
    districtEn: user?.districtEn ?? "",
    updatedAt: lastMsg?.at ?? ticket.createdAt,
  };
}

export const adminTickets: AdminTicket[] = rawAdminTickets.map(enrichTicket);

const ADMIN_TICKET_PATCHES_KEY = "agrisense-admin-ticket-patches";

export function loadAdminTickets(): AdminTicket[] {
  if (typeof window === "undefined") return adminTickets;
  try {
    const patchesRaw = sessionStorage.getItem(ADMIN_TICKET_PATCHES_KEY);
    const patches = patchesRaw
      ? (JSON.parse(patchesRaw) as Record<string, Partial<AdminTicket>>)
      : {};
    return adminTickets.map((t) => ({ ...t, ...patches[t.id] }));
  } catch {
    return adminTickets;
  }
}

export function getAdminTicketById(id: string): AdminTicket | undefined {
  return loadAdminTickets().find((t) => t.id === id);
}

export function patchAdminTicket(id: string, patch: Partial<AdminTicket>) {
  if (typeof window === "undefined") return;
  try {
    const raw = sessionStorage.getItem(ADMIN_TICKET_PATCHES_KEY);
    const patches = raw ? (JSON.parse(raw) as Record<string, Partial<AdminTicket>>) : {};
    patches[id] = { ...patches[id], ...patch };
    sessionStorage.setItem(ADMIN_TICKET_PATCHES_KEY, JSON.stringify(patches));
  } catch {
    sessionStorage.setItem(ADMIN_TICKET_PATCHES_KEY, JSON.stringify({ [id]: patch }));
  }
}

export function appendTicketMessage(
  ticketId: string,
  message: AdminTicketMessage,
  statusPatch?: TicketStatus
) {
  const ticket = getAdminTicketById(ticketId);
  if (!ticket) return;
  const messages = [...ticket.messages, message];
  const nextStatus =
    statusPatch ??
    (message.from === "admin" && ticket.status === "open"
      ? "in_progress"
      : ticket.status);
  patchAdminTicket(ticketId, {
    messages,
    updatedAt: message.at,
    status: nextStatus,
  });
}

export function getTicketActivityLog(ticketId: string): AdminTicketActivity[] {
  const ticket = getAdminTicketById(ticketId);
  if (!ticket) return [];

  const log: AdminTicketActivity[] = [
    {
      id: `${ticketId}-created`,
      ticketId,
      type: "created",
      labelBn: "টিকিট তৈরি হয়েছে",
      labelEn: "Ticket created",
      at: ticket.createdAt,
      actor: ticket.userName,
    },
  ];

  if (ticket.assignee) {
    log.push({
      id: `${ticketId}-assigned`,
      ticketId,
      type: "assigned",
      labelBn: `${ticket.assignee}-এ অ্যাসাইন`,
      labelEn: `Assigned to ${ticket.assignee}`,
      at: ticket.createdAt,
      actor: ticket.assignee,
    });
  }

  ticket.messages.forEach((msg) => {
    if (msg.from === "admin") {
      log.push({
        id: msg.id,
        ticketId,
        type: "reply",
        labelBn: "সাপোর্ট টিমের উত্তর",
        labelEn: "Support team replied",
        at: msg.at,
        actor: msg.authorName ?? ticket.assignee ?? "Support",
      });
    }
  });

  if (ticket.status === "resolved") {
    const lastAdmin = [...ticket.messages].reverse().find((m) => m.from === "admin");
    log.push({
      id: `${ticketId}-resolved`,
      ticketId,
      type: "status",
      labelBn: "সমাধানকৃত হিসেবে চিহ্নিত",
      labelEn: "Marked as resolved",
      at: lastAdmin?.at ?? ticket.updatedAt,
    });
  }

  return log.sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());
}

export const adminTeam = ["Admin Team", "Support Lead", "Billing Team"];

// ─── Content management ─────────────────────────────────────────────

export type ContentPriceTrend = "up" | "down" | "stable";
export type BlogPostStatus = "published" | "draft";

export interface AdminMarketPrice {
  id: string;
  cropBn: string;
  cropEn: string;
  price: number;
  unit: string;
  updatedAt: string;
  marketBn: string;
  marketEn: string;
  trend: ContentPriceTrend;
  changePct: number;
  sourceBn: string;
  sourceEn: string;
}

export interface AdminReview {
  id: string;
  nameBn: string;
  nameEn: string;
  reviewBn: string;
  reviewEn: string;
  roleBn: string;
  roleEn: string;
  districtBn: string;
  districtEn: string;
  rating: number;
  featured: boolean;
  active: boolean;
  createdAt: string;
}

/** @deprecated Use AdminReview */
export type AdminTestimonial = AdminReview;

export interface AdminBlogPost {
  id: string;
  titleBn: string;
  titleEn: string;
  excerptBn: string;
  excerptEn: string;
  bodyBn: string;
  bodyEn: string;
  status: BlogPostStatus;
  date: string;
  authorBn: string;
  authorEn: string;
  readMinutes: number;
  tags: string[];
}

export const marketPrices: AdminMarketPrice[] = [
  {
    id: "mp-1",
    cropBn: "ধান",
    cropEn: "Rice",
    price: 3200,
    unit: "mon",
    updatedAt: daysAgo(0),
    marketBn: "ঢাকা কৃষি বাজার",
    marketEn: "Dhaka Agri Market",
    trend: "up",
    changePct: 2.4,
    sourceBn: "কৃষি বিভাগ",
    sourceEn: "Dept. of Agriculture",
  },
  {
    id: "mp-2",
    cropBn: "টমেটো",
    cropEn: "Tomato",
    price: 45,
    unit: "kg",
    updatedAt: daysAgo(0),
    marketBn: "করিমগঞ্জ হোলসেল",
    marketEn: "Karimganj Wholesale",
    trend: "down",
    changePct: -5.1,
    sourceBn: "স্থানীয় বাজার জরিপ",
    sourceEn: "Local market survey",
  },
  {
    id: "mp-3",
    cropBn: "পেঁয়াজ",
    cropEn: "Onion",
    price: 80,
    unit: "kg",
    updatedAt: daysAgo(1),
    marketBn: "পেঁয়াজ হাট",
    marketEn: "Onion Hat",
    trend: "stable",
    changePct: 0,
    sourceBn: "কৃষি বিভাগ",
    sourceEn: "Dept. of Agriculture",
  },
  {
    id: "mp-4",
    cropBn: "আলু",
    cropEn: "Potato",
    price: 35,
    unit: "kg",
    updatedAt: daysAgo(1),
    marketBn: "ফরিদপুর মার্কেট",
    marketEn: "Faridpur Market",
    trend: "up",
    changePct: 1.2,
    sourceBn: "স্থানীয় বাজার জরিপ",
    sourceEn: "Local market survey",
  },
  {
    id: "mp-5",
    cropBn: "গম",
    cropEn: "Wheat",
    price: 2800,
    unit: "mon",
    updatedAt: daysAgo(2),
    marketBn: "চট্টগ্রাম গোদাম",
    marketEn: "Chittagong Depot",
    trend: "stable",
    changePct: 0.3,
    sourceBn: "খাদ্য মন্ত্রণালয়",
    sourceEn: "Food Ministry",
  },
  {
    id: "mp-6",
    cropBn: "মরিচ",
    cropEn: "Chili",
    price: 120,
    unit: "kg",
    updatedAt: daysAgo(3),
    marketBn: "বগুড়া হোলসেল",
    marketEn: "Bogura Wholesale",
    trend: "up",
    changePct: 8.5,
    sourceBn: "কৃষি বিভাগ",
    sourceEn: "Dept. of Agriculture",
  },
];

export const adminReviews: AdminReview[] = [
  {
    id: "rv-1",
    nameBn: "করিম উদ্দিন",
    nameEn: "Karim Uddin",
    reviewBn: "রোগ শনাক্তকরণ আমার খামার বাঁচিয়েছে।",
    reviewEn: "Disease detection saved my farm.",
    roleBn: "কৃষক",
    roleEn: "Farmer",
    districtBn: "টাঙ্গাইল",
    districtEn: "Tangail",
    rating: 5,
    featured: true,
    active: true,
    createdAt: daysAgo(60),
  },
  {
    id: "rv-2",
    nameBn: "ফাতেমা বেগম",
    nameEn: "Fatema Begum",
    reviewBn: "আবহাওয়া সতর্কতা খুবই কার্যকর।",
    reviewEn: "Weather alerts are very effective.",
    roleBn: "খামার মালিক",
    roleEn: "Farm owner",
    districtBn: "রাজশাহী",
    districtEn: "Rajshahi",
    rating: 5,
    featured: true,
    active: true,
    createdAt: daysAgo(45),
  },
  {
    id: "rv-3",
    nameBn: "নাসির উদ্দিন",
    nameEn: "Nasir Uddin",
    reviewBn: "এআই সহকারী মাঠে কাজে লাগে।",
    reviewEn: "The AI assistant is useful in the field.",
    roleBn: "কৃষক",
    roleEn: "Farmer",
    districtBn: "রংপুর",
    districtEn: "Rangpur",
    rating: 4,
    featured: false,
    active: false,
    createdAt: daysAgo(30),
  },
  {
    id: "rv-4",
    nameBn: "ড. সুমাইয়া আক্তার",
    nameEn: "Dr. Sumaiya Akter",
    reviewBn: "রোগ নির্ণয়ের সঠিকতা আমাকে অবাক করেছে।",
    reviewEn: "The accuracy of disease detection surprised me.",
    roleBn: "কৃষি বিশেষজ্ঞ",
    roleEn: "Agri expert",
    districtBn: "কুষ্টিয়া",
    districtEn: "Kushtia",
    rating: 5,
    featured: true,
    active: true,
    createdAt: daysAgo(20),
  },
  {
    id: "rv-5",
    nameBn: "জামাল হোসেন",
    nameEn: "Jamal Hossen",
    reviewBn: "বাজার মূল্য আপডেট দেখে বিক্রয়ের সিদ্ধান্ত নিতে সুবিধা হয়।",
    reviewEn: "Market price updates help me decide when to sell.",
    roleBn: "কৃষক",
    roleEn: "Farmer",
    districtBn: "যশোর",
    districtEn: "Jashore",
    rating: 4,
    featured: false,
    active: true,
    createdAt: daysAgo(12),
  },
];

/** @deprecated Use adminReviews */
export const testimonials = adminReviews;

export const blogPosts: AdminBlogPost[] = [
  {
    id: "bp-1",
    titleBn: "বোরো ধানে রোগ প্রতিরোধ",
    titleEn: "Disease prevention in Boro rice",
    excerptBn: "বোরো মৌসুমে ধানের প্রধান রোগ ও প্রতিরোধের উপায়।",
    excerptEn: "Main Boro season rice diseases and prevention methods.",
    bodyBn: "বোরো ধানে ব্লাস্ট, ব্রাউন স্পট ও বacterial blight সবচেয়ে সাধারণ। সময়মতো সার প্রয়োগ ও জল নিষ্কাশন রোগ কমায়।",
    bodyEn: "Blast, brown spot, and bacterial blight are most common in Boro rice. Timely fertilizer and drainage reduce disease pressure.",
    status: "published",
    date: daysAgo(7),
    authorBn: "AgriSense টিম",
    authorEn: "AgriSense Team",
    readMinutes: 5,
    tags: ["rice", "disease", "boro"],
  },
  {
    id: "bp-2",
    titleBn: "জৈব চাষের টিপস",
    titleEn: "Organic farming tips",
    excerptBn: "রাসায়নিক ছাড়াই স্বাস্থ্যকর ফসল উৎপাদনের নির্দেশিকা।",
    excerptEn: "Guide to healthy crops without chemicals.",
    bodyBn: "জৈব সার, ফসল পরিবর্তন ও প্রাকৃতিক কীটনাশক ব্যবহার করে মাটির উর্বরতা বজায় রাখুন।",
    bodyEn: "Maintain soil fertility with organic fertilizer, crop rotation, and natural pest control.",
    status: "draft",
    date: daysAgo(2),
    authorBn: "AgriSense টিম",
    authorEn: "AgriSense Team",
    readMinutes: 4,
    tags: ["organic", "tips"],
  },
  {
    id: "bp-3",
    titleBn: "মৌসুমি ফসল নির্বাচন গাইড",
    titleEn: "Seasonal crop selection guide",
    excerptBn: "আবহাওয়া ও মাটি অনুযায়ী সঠিক ফসল বেছে নিন।",
    excerptEn: "Choose the right crop for weather and soil.",
    bodyBn: "আম, আশ্বিন ও শীত—প্রতিটি মৌসুমে ভিন্ন ফসল উপযুক্ত। স্থানীয় কৃষি অফিসের পরামর্শ নিন।",
    bodyEn: "Amán, Aus, and Rabi seasons suit different crops. Consult your local agri office.",
    status: "published",
    date: daysAgo(14),
    authorBn: "AgriSense টিম",
    authorEn: "AgriSense Team",
    readMinutes: 6,
    tags: ["season", "planning"],
  },
  {
    id: "bp-4",
    titleBn: "smart irrigation বেসিক",
    titleEn: "Smart irrigation basics",
    excerptBn: "পানি সাশ্রয়ে IoT সেন্সর ও অ্যাপ ব্যবহার।",
    excerptEn: "Using IoT sensors and the app to save water.",
    bodyBn: "মাটির আর্দ্রতা সেন্সর ও সWeather ডেটা মিলিয়ে সেচের সময় নির্ধারণ করুন।",
    bodyEn: "Combine soil moisture sensors with weather data to schedule irrigation.",
    status: "draft",
    date: daysAgo(1),
    authorBn: "AgriSense টিম",
    authorEn: "AgriSense Team",
    readMinutes: 7,
    tags: ["irrigation", "iot"],
  },
];

const ADMIN_CONTENT_DELETED_KEY = "agrisense-admin-content-deleted";
const ADMIN_CONTENT_PRICE_PATCHES_KEY = "agrisense-admin-content-price-patches";
const ADMIN_CONTENT_REVIEW_PATCHES_KEY = "agrisense-admin-content-review-patches";
const ADMIN_CONTENT_BLOG_PATCHES_KEY = "agrisense-admin-content-blog-patches";
const ADMIN_PRICE_CREATED_KEY = "agrisense-admin-price-created";
const ADMIN_REVIEW_CREATED_KEY = "agrisense-admin-review-created";
const ADMIN_BLOG_CREATED_KEY = "agrisense-admin-blog-created";

type ContentDeletedStore = {
  prices: string[];
  reviews: string[];
  blog: string[];
};

function readDeleted(): ContentDeletedStore {
  if (typeof window === "undefined") {
    return { prices: [], reviews: [], blog: [] };
  }
  try {
    const raw = sessionStorage.getItem(ADMIN_CONTENT_DELETED_KEY);
    if (!raw) return { prices: [], reviews: [], blog: [] };
    const parsed = JSON.parse(raw) as Partial<ContentDeletedStore> & {
      testimonials?: string[];
      faq?: string[];
    };
    return {
      prices: parsed.prices ?? [],
      reviews: parsed.reviews ?? parsed.testimonials ?? [],
      blog: parsed.blog ?? [],
    };
  } catch {
    return { prices: [], reviews: [], blog: [] };
  }
}

function writeDeleted(store: ContentDeletedStore) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(ADMIN_CONTENT_DELETED_KEY, JSON.stringify(store));
}

function applyPatches<T extends { id: string }>(
  base: T[],
  patchKey: string,
  deletedIds: string[]
): T[] {
  let patches: Record<string, Partial<T>> = {};
  if (typeof window !== "undefined") {
    try {
      const raw = sessionStorage.getItem(patchKey);
      patches = raw ? (JSON.parse(raw) as Record<string, Partial<T>>) : {};
    } catch {
      patches = {};
    }
  }
  return base
    .filter((item) => !deletedIds.includes(item.id))
    .map((item) => ({ ...item, ...patches[item.id] }));
}

function patchItem<T extends { id: string }>(patchKey: string, id: string, patch: Partial<T>) {
  if (typeof window === "undefined") return;
  try {
    const raw = sessionStorage.getItem(patchKey);
    const patches = raw ? (JSON.parse(raw) as Record<string, Partial<T>>) : {};
    patches[id] = { ...patches[id], ...patch };
    sessionStorage.setItem(patchKey, JSON.stringify(patches));
  } catch {
    sessionStorage.setItem(patchKey, JSON.stringify({ [id]: patch }));
  }
}

function deleteItem(type: keyof ContentDeletedStore, id: string) {
  const store = readDeleted();
  if (!store[type].includes(id)) {
    store[type] = [...store[type], id];
    writeDeleted(store);
  }
}

export function loadMarketPrices(): AdminMarketPrice[] {
  const deleted = readDeleted();
  const base = applyPatches(marketPrices, ADMIN_CONTENT_PRICE_PATCHES_KEY, deleted.prices);
  if (typeof window === "undefined") return base;
  try {
    const raw = sessionStorage.getItem(ADMIN_PRICE_CREATED_KEY);
    const created = raw ? (JSON.parse(raw) as AdminMarketPrice[]) : [];
    return [...base, ...created];
  } catch {
    return base;
  }
}

export function getMarketPriceById(id: string): AdminMarketPrice | undefined {
  return loadMarketPrices().find((p) => p.id === id);
}

export function patchMarketPrice(id: string, patch: Partial<AdminMarketPrice>) {
  patchItem(ADMIN_CONTENT_PRICE_PATCHES_KEY, id, patch);
}

export function deleteMarketPrice(id: string) {
  deleteItem("prices", id);
}

export function createMarketPrice(
  input: Omit<AdminMarketPrice, "id" | "updatedAt" | "trend" | "changePct"> & {
    trend?: ContentPriceTrend;
    changePct?: number;
  }
): AdminMarketPrice {
  const price: AdminMarketPrice = {
    ...input,
    id: `mp-${Date.now()}`,
    trend: input.trend ?? "stable",
    changePct: input.changePct ?? 0,
    updatedAt: new Date().toISOString(),
  };
  if (typeof window !== "undefined") {
    try {
      const raw = sessionStorage.getItem(ADMIN_PRICE_CREATED_KEY);
      const existing = raw ? (JSON.parse(raw) as AdminMarketPrice[]) : [];
      sessionStorage.setItem(ADMIN_PRICE_CREATED_KEY, JSON.stringify([...existing, price]));
    } catch {
      sessionStorage.setItem(ADMIN_PRICE_CREATED_KEY, JSON.stringify([price]));
    }
  }
  return price;
}

export function loadReviews(): AdminReview[] {
  const deleted = readDeleted();
  if (typeof window !== "undefined") {
    const legacy = sessionStorage.getItem("agrisense-admin-content-testimonial-patches");
    if (legacy && !sessionStorage.getItem(ADMIN_CONTENT_REVIEW_PATCHES_KEY)) {
      sessionStorage.setItem(ADMIN_CONTENT_REVIEW_PATCHES_KEY, legacy);
    }
  }
  const patched = applyPatches(adminReviews, ADMIN_CONTENT_REVIEW_PATCHES_KEY, deleted.reviews);
  if (typeof window === "undefined") return patched;
  try {
    const raw = sessionStorage.getItem(ADMIN_REVIEW_CREATED_KEY);
    const created = raw ? (JSON.parse(raw) as AdminReview[]) : [];
    return [...patched, ...created];
  } catch {
    return patched;
  }
}

export function getReviewById(id: string): AdminReview | undefined {
  return loadReviews().find((r) => r.id === id);
}

export function patchReview(id: string, patch: Partial<AdminReview>) {
  patchItem(ADMIN_CONTENT_REVIEW_PATCHES_KEY, id, patch);
}

export function deleteReview(id: string) {
  deleteItem("reviews", id);
}

export function createReview(
  input: Omit<AdminReview, "id" | "createdAt">
): AdminReview {
  const review: AdminReview = {
    ...input,
    id: `rv-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  if (typeof window !== "undefined") {
    try {
      const raw = sessionStorage.getItem(ADMIN_REVIEW_CREATED_KEY);
      const existing = raw ? (JSON.parse(raw) as AdminReview[]) : [];
      sessionStorage.setItem(ADMIN_REVIEW_CREATED_KEY, JSON.stringify([...existing, review]));
    } catch {
      sessionStorage.setItem(ADMIN_REVIEW_CREATED_KEY, JSON.stringify([review]));
    }
  }
  return review;
}

/** @deprecated Use loadReviews */
export function loadTestimonials(): AdminReview[] {
  return loadReviews();
}

/** @deprecated Use getReviewById */
export function getTestimonialById(id: string): AdminReview | undefined {
  return getReviewById(id);
}

/** @deprecated Use patchReview */
export function patchTestimonial(id: string, patch: Partial<AdminReview>) {
  patchReview(id, patch);
}

/** @deprecated Use deleteReview */
export function deleteTestimonial(id: string) {
  deleteReview(id);
}

export function loadBlogPosts(): AdminBlogPost[] {
  const deleted = readDeleted();
  const base = applyPatches(blogPosts, ADMIN_CONTENT_BLOG_PATCHES_KEY, deleted.blog);
  if (typeof window === "undefined") {
    return base.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }
  try {
    const raw = sessionStorage.getItem(ADMIN_BLOG_CREATED_KEY);
    const created = raw ? (JSON.parse(raw) as AdminBlogPost[]) : [];
    return [...base, ...created].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  } catch {
    return base.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }
}

export function getBlogPostById(id: string): AdminBlogPost | undefined {
  return loadBlogPosts().find((b) => b.id === id);
}

export function patchBlogPost(id: string, patch: Partial<AdminBlogPost>) {
  patchItem(ADMIN_CONTENT_BLOG_PATCHES_KEY, id, patch);
}

export function deleteBlogPost(id: string) {
  deleteItem("blog", id);
}

export function createBlogPost(
  input: Omit<AdminBlogPost, "id" | "date" | "readMinutes"> & {
    date?: string;
    readMinutes?: number;
  }
): AdminBlogPost {
  const post: AdminBlogPost = {
    ...input,
    id: `bp-${Date.now()}`,
    date: input.date ?? new Date().toISOString(),
    readMinutes: input.readMinutes ?? 5,
  };
  if (typeof window !== "undefined") {
    try {
      const raw = sessionStorage.getItem(ADMIN_BLOG_CREATED_KEY);
      const existing = raw ? (JSON.parse(raw) as AdminBlogPost[]) : [];
      sessionStorage.setItem(ADMIN_BLOG_CREATED_KEY, JSON.stringify([...existing, post]));
    } catch {
      sessionStorage.setItem(ADMIN_BLOG_CREATED_KEY, JSON.stringify([post]));
    }
  }
  return post;
}

// ─── System logs ────────────────────────────────────────────────────

export interface AdminLog {
  id: string;
  timestamp: string;
  eventType: LogEventType;
  userName: string;
  details: string;
}

export const adminLogs: AdminLog[] = [
  { id: "log-1", timestamp: hoursAgo(1), eventType: "signup", userName: "ফাতেমা বেগম", details: "New user registration — free plan" },
  { id: "log-2", timestamp: hoursAgo(2), eventType: "payment", userName: "জামাল হোসেন", details: "Payment failed: Pro plan renewal — card declined" },
  { id: "log-3", timestamp: hoursAgo(3), eventType: "api_error", userName: "system", details: "Gemini API timeout (retry succeeded after 2.4s)" },
  { id: "log-4", timestamp: hoursAgo(5), eventType: "login", userName: "করিম উদ্দিন", details: "Successful login from Dhaka — mobile Chrome" },
  { id: "log-5", timestamp: hoursAgo(8), eventType: "admin_action", userName: "Super Admin", details: "Suspended user u6 — policy violation" },
  { id: "log-6", timestamp: daysAgo(1), eventType: "signup", userName: "রোকসানা পারভীন", details: "New user registration — referred by u3" },
  { id: "log-7", timestamp: daysAgo(1), eventType: "payment", userName: "ফাতেমা বেগম", details: "Pro plan payment successful — ৳499/mo" },
  { id: "log-8", timestamp: daysAgo(1), eventType: "api_error", userName: "system", details: "OpenWeather API rate limit hit — cached response served" },
  { id: "log-9", timestamp: daysAgo(2), eventType: "login", userName: "নাসির উদ্দিন", details: "Successful login from Rajshahi" },
  { id: "log-10", timestamp: daysAgo(2), eventType: "admin_action", userName: "Support Lead", details: "Approved marketplace listing m-12" },
  { id: "log-11", timestamp: daysAgo(3), eventType: "payment", userName: "আব্দুল করিম", details: "Enterprise plan invoice generated" },
  { id: "log-12", timestamp: daysAgo(4), eventType: "signup", userName: "সালমা খাতুন", details: "New user registration — farm owner role" },
  { id: "log-13", timestamp: daysAgo(5), eventType: "api_error", userName: "system", details: "Supabase storage upload failed — retry succeeded" },
  { id: "log-14", timestamp: daysAgo(6), eventType: "login", userName: "মো. রফিক", details: "Failed login attempt — incorrect password (3rd try)" },
  { id: "log-15", timestamp: daysAgo(7), eventType: "admin_action", userName: "Super Admin", details: "Updated market price for Rice (ধান) — ৳3200/mon" },
];

// ─── Admin settings ───────────────────────────────────────────────

export const adminAccounts = [
  { id: "a1", name: "Super Admin", email: "admin@agrisense.ai", role: "super_admin", active: true },
  { id: "a2", name: "Support Lead", email: "support@agrisense.ai", role: "sub_admin", active: true },
];

export const featureFlags = [
  { id: "ff-1", key: "marketplace", labelKey: "admin.flagMarketplace" as const, enabled: true },
  { id: "ff-2", key: "ai_chat", labelKey: "admin.flagAiChat" as const, enabled: true },
  { id: "ff-3", key: "disease_detection", labelKey: "admin.flagDisease" as const, enabled: true },
  { id: "ff-4", key: "maintenance_mode", labelKey: "admin.flagMaintenance" as const, enabled: false },
];

export const PIE_COLORS = ["#3F8C5F", "#F4B942", "#8FD19E"];
