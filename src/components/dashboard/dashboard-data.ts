export type WeatherCondition = "sunny" | "cloudy" | "rainy" | "stormy";

export interface DashboardStats {
  totalFarms: number;
  activeCrops: number;
  diseaseAlertsThisWeek: number;
  todayWeather: {
    temperatureC: number;
    condition: WeatherCondition;
  };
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

export interface DashboardData {
  farmerName: string;
  stats: DashboardStats;
  recentDiseaseReports: DiseaseReport[];
  weatherAlert: WeatherAlert | null;
  cropHealthTrend: CropHealthPoint[];
}

function daysAgo(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString();
}

export const mockDashboardData: DashboardData = {
  farmerName: "রহিম উদ্দিন",
  stats: {
    totalFarms: 3,
    activeCrops: 7,
    diseaseAlertsThisWeek: 2,
    todayWeather: {
      temperatureC: 32,
      condition: "cloudy",
    },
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
    {
      id: "dr-003",
      cropThumbnail:
        "https://images.unsplash.com/photo-1594282290618-4fd182d240d3?w=80&h=80&fit=crop",
      diseaseNameBn: "টমেটোর ব্যাকটেরিয়াল উইল্ট",
      diseaseNameEn: "Tomato Bacterial Wilt",
      confidence: 91,
      detectedAt: daysAgo(5),
    },
    {
      id: "dr-004",
      cropThumbnail:
        "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=80&h=80&fit=crop",
      diseaseNameBn: "ভুট্টার রাস্ট",
      diseaseNameEn: "Corn Rust",
      confidence: 78,
      detectedAt: daysAgo(6),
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
};

export async function fetchDashboardData(): Promise<DashboardData> {
  await new Promise((resolve) => setTimeout(resolve, 900));
  return mockDashboardData;
}
