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
  },
];

// ─── Farms oversight ──────────────────────────────────────────────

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
  },
];

// ─── Marketplace moderation ───────────────────────────────────────

export interface AdminListing {
  id: string;
  productNameBn: string;
  productNameEn: string;
  sellerName: string;
  sellerId: string;
  price: number;
  unit: string;
  imageUrl: string;
  status: ListingModerationStatus;
  flagReason?: "spam" | "fake" | "wrong_price";
  submittedAt: string;
}

export const adminListings: AdminListing[] = [
  {
    id: "lst-1",
    productNameBn: "তাজা ধান (ব্রি-২৮)",
    productNameEn: "Fresh Rice (BR-28)",
    sellerName: "করিম উদ্দিন",
    sellerId: "u1",
    price: 3200,
    unit: "mon",
    imageUrl:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&h=200&fit=crop",
    status: "pending",
    submittedAt: daysAgo(0),
  },
  {
    id: "lst-2",
    productNameBn: "জৈব টমেটো",
    productNameEn: "Organic Tomato",
    sellerName: "ফাতেমা বেগম",
    sellerId: "u2",
    price: 45,
    unit: "kg",
    imageUrl:
      "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=200&h=200&fit=crop",
    status: "reported",
    flagReason: "wrong_price",
    submittedAt: daysAgo(1),
  },
  {
    id: "lst-3",
    productNameBn: "পেঁয়াজ (দেশি)",
    productNameEn: "Local Onion",
    sellerName: "জামাল হোসেন",
    sellerId: "u6",
    price: 80,
    unit: "kg",
    imageUrl:
      "https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=200&h=200&fit=crop",
    status: "reported",
    flagReason: "spam",
    submittedAt: daysAgo(2),
  },
  {
    id: "lst-4",
    productNameBn: "মিষ্টি কুমড়া",
    productNameEn: "Sweet Pumpkin",
    sellerName: "নাসির উদ্দিন",
    sellerId: "u7",
    price: 35,
    unit: "kg",
    imageUrl:
      "https://images.unsplash.com/photo-1570586437263-78eee49c8ccb?w=200&h=200&fit=crop",
    status: "approved",
    submittedAt: daysAgo(5),
  },
];

// ─── AI Performance ───────────────────────────────────────────────

export const aiFeedbackTrend = Array.from({ length: 14 }, (_, i) => ({
  date: dateOnly(13 - i),
  thumbsUp: Math.floor(70 + Math.random() * 20),
  thumbsDown: Math.floor(5 + Math.random() * 10),
}));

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

export const lowConfidenceQueue = [
  {
    id: "lc-1",
    diseaseBn: "অজানা পাতার দাগ",
    diseaseEn: "Unknown leaf spot",
    confidence: 42,
    cropBn: "ধান",
    cropEn: "Rice",
    date: daysAgo(0),
    userId: "u1",
  },
  {
    id: "lc-2",
    diseaseBn: "সম্ভাব্য ছত্রাক সংক্রমণ",
    diseaseEn: "Possible fungal infection",
    confidence: 38,
    cropBn: "টমেটো",
    cropEn: "Tomato",
    date: daysAgo(1),
    userId: "u2",
  },
];

// ─── Billing ──────────────────────────────────────────────────────

export const billingSummary = {
  mrr: 2847500,
  arr: 34170000,
  activePaid: 2427,
  failedPayments: 12,
  churnRate: 2.1,
};

export interface AdminSubscription {
  id: string;
  userName: string;
  userId: string;
  plan: SubscriptionPlan;
  amount: number;
  nextBilling: string;
  status: "active" | "failed" | "cancelled";
}

export const adminSubscriptions: AdminSubscription[] = [
  {
    id: "sub-1",
    userName: "ফাতেমা বেগম",
    userId: "u2",
    plan: "pro",
    amount: 999,
    nextBilling: dateOnly(-15),
    status: "active",
  },
  {
    id: "sub-2",
    userName: "AgroTech Ltd",
    userId: "u5",
    plan: "enterprise",
    amount: 9999,
    nextBilling: dateOnly(-20),
    status: "active",
  },
  {
    id: "sub-3",
    userName: "জামাল হোসেন",
    userId: "u6",
    plan: "pro",
    amount: 999,
    nextBilling: dateOnly(-2),
    status: "failed",
  },
];

export const failedPayments = [
  {
    id: "fp-1",
    userName: "জামাল হোসেন",
    amount: 999,
    failedAt: daysAgo(2),
    reason: "Insufficient funds",
  },
  {
    id: "fp-2",
    userName: "রোকসানা পারভীন",
    amount: 999,
    failedAt: daysAgo(5),
    reason: "Card expired",
  },
];

export const promoCodes = [
  { id: "pc-1", code: "KRISHI2026", discount: 20, active: true, uses: 145 },
  { id: "pc-2", code: "BORO50", discount: 50, active: true, uses: 32 },
  { id: "pc-3", code: "LAUNCH100", discount: 100, active: false, uses: 500 },
];

export const planChangeLog = [
  {
    id: "pcl-1",
    userName: "নাসির উদ্দিন",
    from: "free" as SubscriptionPlan,
    to: "pro" as SubscriptionPlan,
    date: daysAgo(10),
  },
  {
    id: "pcl-2",
    userName: "ফাতেমা বেগম",
    from: "pro" as SubscriptionPlan,
    to: "enterprise" as SubscriptionPlan,
    date: daysAgo(30),
  },
];

// ─── Support tickets ──────────────────────────────────────────────

export interface AdminTicket {
  id: string;
  userId: string;
  userName: string;
  subject: string;
  category: string;
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: string;
  assignee?: string;
  messages: { id: string; from: "user" | "admin"; text: string; at: string }[];
}

export const adminTickets: AdminTicket[] = [
  {
    id: "tkt-1",
    userId: "u6",
    userName: "জামাল হোসেন",
    subject: "পেমেন্ট ব্যর্থ হয়েছে",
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
      },
    ],
  },
  {
    id: "tkt-3",
    userId: "u3",
    userName: "আব্দুল মালেক",
    subject: "মার্কেটপ্লেসে যোগাযোগ করতে পারছি না",
    category: "marketplace",
    priority: "low",
    status: "resolved",
    createdAt: daysAgo(5),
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
      },
    ],
  },
  {
    id: "tkt-4",
    userId: "u2",
    userName: "ফাতেমা বেগম",
    subject: "আবহাওয়া সতর্কতা ইমেইল পাচ্ছি না",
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
    userId: "u4",
    userName: "নাসির উদ্দিন",
    subject: "খামার ড্যাশবোর্ড লোড হচ্ছে না",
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
      },
    ],
  },
  {
    id: "tkt-6",
    userId: "u5",
    userName: "রোকসানা পারভীন",
    subject: "Pro প্ল্যানে আপগ্রেড করতে সমস্যা",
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
    userName: "মো. রফিক",
    subject: "ছবি আপলোড বারবার ব্যর্থ",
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
      },
    ],
  },
];

export const adminTeam = ["Admin Team", "Support Lead", "Billing Team"];

// ─── Content management ─────────────────────────────────────────────

export const marketPrices = [
  { id: "mp-1", cropBn: "ধান", cropEn: "Rice", price: 3200, unit: "mon", updatedAt: daysAgo(0) },
  { id: "mp-2", cropBn: "টমেটো", cropEn: "Tomato", price: 45, unit: "kg", updatedAt: daysAgo(0) },
  { id: "mp-3", cropBn: "পেঁয়াজ", cropEn: "Onion", price: 80, unit: "kg", updatedAt: daysAgo(1) },
  { id: "mp-4", cropBn: "আলু", cropEn: "Potato", price: 35, unit: "kg", updatedAt: daysAgo(1) },
  { id: "mp-5", cropBn: "গম", cropEn: "Wheat", price: 2800, unit: "mon", updatedAt: daysAgo(2) },
  { id: "mp-6", cropBn: "মরিচ", cropEn: "Chili", price: 120, unit: "kg", updatedAt: daysAgo(3) },
];

export const testimonials = [
  { id: "tm-1", nameBn: "করিম উদ্দিন", nameEn: "Karim Uddin", quoteBn: "রোগ শনাক্তকরণ আমার খামার বাঁচিয়েছে।", quoteEn: "Disease detection saved my farm.", active: true },
  { id: "tm-2", nameBn: "ফাতেমা বেগম", nameEn: "Fatema Begum", quoteBn: "আবহাওয়া সতর্কতা খুবই কার্যকর।", quoteEn: "Weather alerts are very effective.", active: true },
  { id: "tm-3", nameBn: "নাসির উদ্দিন", nameEn: "Nasir Uddin", quoteBn: "এআই সহকারী মাঠে কাজে লাগে।", quoteEn: "The AI assistant is useful in the field.", active: false },
];

export const faqEntries = [
  { id: "faq-1", qBn: "ফ্রি প্ল্যানে কী কী আছে?", qEn: "What's in the free plan?", aBn: "১টি খামার, বেসিক আবহাওয়া।", aEn: "1 farm, basic weather.", active: true },
  { id: "faq-2", qBn: "কীভাবে Pro-তে আপগ্রেড করব?", qEn: "How to upgrade to Pro?", aBn: "সেটিংস থেকে সাবস্ক্রিপশন ট্যাবে যান।", aEn: "Go to Settings > Subscription tab.", active: true },
  { id: "faq-3", qBn: "রোগ নির্ণয় কীভাবে কাজ করে?", qEn: "How does disease detection work?", aBn: "গাছের ছবি তুলে এআই বিশ্লেষণ করুন।", aEn: "Take a plant photo and let AI analyze it.", active: true },
  { id: "faq-4", qBn: "ডেটা কি নিরাপদ?", qEn: "Is my data secure?", aBn: "হ্যাঁ, সব ডেটা এনক্রিপ্টেড।", aEn: "Yes, all data is encrypted.", active: false },
];

export const blogPosts = [
  { id: "bp-1", titleBn: "বোরো ধানে রোগ প্রতিরোধ", titleEn: "Disease prevention in Boro rice", status: "published" as const, date: daysAgo(7) },
  { id: "bp-2", titleBn: "জৈব চাষের টিপস", titleEn: "Organic farming tips", status: "draft" as const, date: daysAgo(2) },
  { id: "bp-3", titleBn: "মৌসুমি ফসল নির্বাচন গাইড", titleEn: "Seasonal crop selection guide", status: "published" as const, date: daysAgo(14) },
];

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
