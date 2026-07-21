export type WeatherCondition = "sunny" | "cloudy" | "rainy" | "stormy";

export interface DashboardStats {
  totalFarms: number;
  activeCrops: number;
  diseaseAlertsThisWeek: number;
  todayWeather: {
    temperatureC: number;
    condition: WeatherCondition;
  };
  activeListings?: number;
  pendingDeliveries?: number;
  unpaidOrders?: number;
  cropPlans?: number;
}

export interface DiseaseReport {
  id: string;
  cropThumbnail: string;
  diseaseNameBn: string;
  diseaseNameEn: string;
  confidence: number;
  detectedAt: string;
}

export interface WeatherAlert {
  id: string;
  type: "rain" | "flood";
  messageBn: string;
  messageEn: string;
  severity: "warning" | "danger";
}

export interface CropHealthPoint {
  date: string;
  score: number;
}

export interface DashboardActivityItem {
  id: string;
  type: "order" | "plan" | "farm" | "disease";
  titleBn: string;
  titleEn: string;
  metaBn: string;
  metaEn: string;
  href: string;
  at: string;
}

export interface DashboardData {
  farmerName: string;
  location?: string | null;
  avatarUrl?: string | null;
  stats: DashboardStats;
  recentDiseaseReports: DiseaseReport[];
  weatherAlert: WeatherAlert | null;
  cropHealthTrend: CropHealthPoint[];
  activity?: DashboardActivityItem[];
}

function daysAgo(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString();
}

export const mockDashboardData: DashboardData = {
  farmerName: "রহিম উদ্দিন",
  location: "টাঙ্গাইল",
  stats: {
    totalFarms: 3,
    activeCrops: 7,
    diseaseAlertsThisWeek: 2,
    todayWeather: {
      temperatureC: 32,
      condition: "cloudy",
    },
    activeListings: 2,
    pendingDeliveries: 1,
    unpaidOrders: 1,
    cropPlans: 3,
  },
  recentDiseaseReports: [
    {
      id: "dr-001",
      cropThumbnail:
        "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=80&h=80&fit=crop",
      diseaseNameBn: "ধানের ব্লাস্ট",
      diseaseNameEn: "Rice Blast",
      confidence: 94,
      detectedAt: daysAgo(1),
    },
    {
      id: "dr-002",
      cropThumbnail:
        "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=80&h=80&fit=crop",
      diseaseNameBn: "আলুর আর্লি ব্লাইট",
      diseaseNameEn: "Potato Early Blight",
      confidence: 87,
      detectedAt: daysAgo(3),
    },
  ],
  weatherAlert: {
    id: "wa-001",
    type: "rain",
    messageBn:
      "আগামী ২৪ ঘণ্টায় আপনার এলাকায় ভারী বৃষ্টির সম্ভাবনা। সেচ ও কীটনাশক প্রয়োগ স্থগিত রাখুন।",
    messageEn:
      "Heavy rain expected in your area in the next 24 hours. Postpone irrigation and pesticide application.",
    severity: "warning",
  },
  cropHealthTrend: [
    { date: daysAgo(6), score: 72 },
    { date: daysAgo(5), score: 74 },
    { date: daysAgo(4), score: 71 },
    { date: daysAgo(3), score: 76 },
    { date: daysAgo(2), score: 79 },
    { date: daysAgo(1), score: 81 },
    { date: daysAgo(0), score: 83 },
  ],
  activity: [
    {
      id: "act-1",
      type: "order",
      titleBn: "মিষ্টি আম (হিমসাগর)",
      titleEn: "Himsagar Mangoes",
      metaBn: "পেমেন্ট: pending · ডেলিভারি: preparing",
      metaEn: "Payment: pending · Delivery: preparing",
      href: "/delivery-payment",
      at: daysAgo(0),
    },
    {
      id: "act-2",
      type: "plan",
      titleBn: "ধান (বোরো)",
      titleEn: "Rice (Boro)",
      metaBn: "ফসল পরিকল্পনা · আনুমানিক লাভ ৳142500",
      metaEn: "Crop plan · Est. profit ৳142500",
      href: "/crop-planning",
      at: daysAgo(2),
    },
  ],
};

export async function fetchDashboardData(): Promise<DashboardData> {
  const { isSupabaseConfigured } = await import("@/lib/platform-demo");

  if (!isSupabaseConfigured()) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return mockDashboardData;
  }

  try {
    const response = await fetch("/api/dashboard", {
      credentials: "same-origin",
      cache: "no-store",
    });

    if (!response.ok) {
      return mockDashboardData;
    }

    const data = (await response.json()) as { dashboard?: DashboardData };
    return data.dashboard ?? mockDashboardData;
  } catch {
    return mockDashboardData;
  }
}
