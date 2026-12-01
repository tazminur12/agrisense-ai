/**
 * Shapes aligned with OpenWeather One Call API for easy swap later.
 * @see https://openweathermap.org/api/one-call-3
 */

export interface WeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface CurrentWeather {
  dt: number;
  temp: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
  weather: WeatherCondition[];
}

export interface DailyForecast {
  dt: number;
  temp: { min: number; max: number };
  weather: WeatherCondition[];
  pop: number;
}

export interface HourlyForecast {
  dt: number;
  temp: number;
  pop: number;
}

export type AlertSeverity = "watch" | "warning";
export type AlertType = "rain" | "flood";

export interface WeatherAlert {
  type: AlertType;
  severity: AlertSeverity;
  active: boolean;
  messageBn: string;
  messageEn: string;
}

export interface IrrigationSuggestion {
  needed: boolean;
  moistureLevel: number;
  messageBn: string;
  messageEn: string;
}

export interface FarmLocation {
  id: string;
  nameBn: string;
  nameEn: string;
  lat: number;
  lon: number;
  districtBn: string;
  districtEn: string;
}

export interface WeatherResponse {
  lat: number;
  lon: number;
  timezone: string;
  current: CurrentWeather;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
  alerts: WeatherAlert[];
  irrigation: IrrigationSuggestion;
}

function startOfDay(offsetDays = 0): number {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offsetDays);
  return Math.floor(d.getTime() / 1000);
}

function hourlyFromNow(hours: number, temp: number, pop: number): HourlyForecast {
  const d = new Date();
  d.setMinutes(0, 0, 0);
  d.setHours(d.getHours() + hours);
  return { dt: Math.floor(d.getTime() / 1000), temp, pop };
}

const cloudy: WeatherCondition[] = [
  { id: 803, main: "Clouds", description: "broken clouds", icon: "04d" },
];

const rainy: WeatherCondition[] = [
  { id: 500, main: "Rain", description: "light rain", icon: "10d" },
];

const clear: WeatherCondition[] = [
  { id: 800, main: "Clear", description: "clear sky", icon: "01d" },
];

const drizzle: WeatherCondition[] = [
  { id: 300, main: "Drizzle", description: "light drizzle", icon: "09d" },
];

export const farmLocations: FarmLocation[] = [
  {
    id: "farm-1",
    nameBn: "উত্তর মাঠ",
    nameEn: "North Field",
    lat: 24.2513,
    lon: 89.9167,
    districtBn: "টাঙ্গাইল",
    districtEn: "Tangail",
  },
  {
    id: "farm-2",
    nameBn: "দক্ষিণ বাগান",
    nameEn: "South Garden",
    lat: 24.3745,
    lon: 88.6042,
    districtBn: "রাজশাহী",
    districtEn: "Rajshahi",
  },
  {
    id: "farm-3",
    nameBn: "পশ্চিম প্লট",
    nameEn: "West Plot",
    lat: 22.8456,
    lon: 89.5403,
    districtBn: "খুলনা",
    districtEn: "Khulna",
  },
];

const weatherByFarm: Record<string, WeatherResponse> = {
  "farm-1": {
    lat: 24.2513,
    lon: 89.9167,
    timezone: "Asia/Dhaka",
    current: {
      dt: startOfDay(0),
      temp: 32,
      feels_like: 36,
      humidity: 78,
      wind_speed: 3.2,
      weather: cloudy,
    },
    hourly: [
      hourlyFromNow(0, 32, 0.15),
      hourlyFromNow(1, 31, 0.2),
      hourlyFromNow(2, 30, 0.25),
      hourlyFromNow(3, 29, 0.35),
      hourlyFromNow(4, 29, 0.45),
      hourlyFromNow(5, 28, 0.55),
      hourlyFromNow(6, 28, 0.6),
      hourlyFromNow(7, 27, 0.65),
      hourlyFromNow(8, 27, 0.7),
      hourlyFromNow(9, 26, 0.75),
      hourlyFromNow(10, 26, 0.8),
      hourlyFromNow(11, 25, 0.82),
      hourlyFromNow(12, 25, 0.85),
      hourlyFromNow(13, 24, 0.88),
      hourlyFromNow(14, 24, 0.9),
      hourlyFromNow(15, 24, 0.85),
      hourlyFromNow(16, 25, 0.7),
      hourlyFromNow(17, 26, 0.55),
      hourlyFromNow(18, 27, 0.4),
      hourlyFromNow(19, 28, 0.3),
      hourlyFromNow(20, 28, 0.2),
      hourlyFromNow(21, 29, 0.15),
      hourlyFromNow(22, 29, 0.1),
      hourlyFromNow(23, 30, 0.08),
    ],
    daily: Array.from({ length: 7 }, (_, i) => ({
      dt: startOfDay(i),
      temp: { min: 26 + (i % 2), max: 33 - (i % 3) },
      weather: i === 2 || i === 3 ? rainy : cloudy,
      pop: i === 2 ? 0.85 : i === 3 ? 0.7 : 0.2 + i * 0.05,
    })),
    alerts: [
      {
        type: "rain",
        severity: "watch",
        active: true,
        messageBn: "আগামী ২৪ ঘণ্টায় ভারী বৃষ্টির সম্ভাবনা। সেচ ও কীটনাশক প্রয়োগ স্থগিত রাখুন।",
        messageEn: "Heavy rain expected in the next 24 hours. Postpone irrigation and pesticide application.",
      },
      {
        type: "flood",
        severity: "warning",
        active: false,
        messageBn: "নিম্নাঞ্চলে জলাবদ্ধতার ঝুঁকি। পানি নিষ্কাশনের ব্যবস্থা করুন।",
        messageEn: "Risk of waterlogging in low areas. Ensure drainage is clear.",
      },
    ],
    irrigation: {
      needed: false,
      moistureLevel: 72,
      messageBn: "আজ সেচ দেওয়ার প্রয়োজন নেই, মাটিতে যথেষ্ট আদ্রতা আছে",
      messageEn: "No irrigation needed today, soil moisture is sufficient",
    },
  },
  "farm-2": {
    lat: 24.3636,
    lon: 88.6241,
    timezone: "Asia/Dhaka",
    current: {
      dt: startOfDay(0),
      temp: 35,
      feels_like: 38,
      humidity: 55,
      wind_speed: 2.1,
      weather: clear,
    },
    hourly: Array.from({ length: 24 }, (_, i) =>
      hourlyFromNow(i, 34 - Math.floor(i / 6), 0.02 + (i > 14 ? 0.05 : 0))
    ),
    daily: Array.from({ length: 7 }, (_, i) => ({
      dt: startOfDay(i),
      temp: { min: 27, max: 36 - (i > 4 ? 1 : 0) },
      weather: i === 5 ? cloudy : clear,
      pop: i === 5 ? 0.25 : 0.05,
    })),
    alerts: [
      {
        type: "rain",
        severity: "watch",
        active: false,
        messageBn: "আগামী ২৪ ঘণ্টায় ভারী বৃষ্টির সম্ভাবনা।",
        messageEn: "Heavy rain expected in the next 24 hours.",
      },
      {
        type: "flood",
        severity: "warning",
        active: false,
        messageBn: "বন্যা সতর্কতা নেই।",
        messageEn: "No flood warning at this time.",
      },
    ],
    irrigation: {
      needed: true,
      moistureLevel: 38,
      messageBn: "মাটি শুকিয়ে যাচ্ছে — আজ সন্ধ্যায় হালকা সেচ দিন",
      messageEn: "Soil is drying out — light irrigation recommended this evening",
    },
  },
  "farm-3": {
    lat: 22.8456,
    lon: 89.5403,
    timezone: "Asia/Dhaka",
    current: {
      dt: startOfDay(0),
      temp: 28,
      feels_like: 30,
      humidity: 92,
      wind_speed: 5.8,
      weather: rainy,
    },
    hourly: Array.from({ length: 24 }, (_, i) =>
      hourlyFromNow(i, 27 + (i % 3), 0.6 + (i % 5) * 0.08)
    ),
    daily: Array.from({ length: 7 }, (_, i) => ({
      dt: startOfDay(i),
      temp: { min: 25, max: 30 },
      weather: i < 4 ? rainy : drizzle,
      pop: 0.75 - i * 0.08,
    })),
    alerts: [
      {
        type: "rain",
        severity: "warning",
        active: true,
        messageBn: "আগামী ২৪ ঘণ্টায় ভারী বৃষ্টির সম্ভাবনা। ফসল সংগ্রহ ও সার প্রয়োগ পিছিয়ে দিন।",
        messageEn: "Heavy rain expected in the next 24 hours. Delay harvest and fertilizer application.",
      },
      {
        type: "flood",
        severity: "warning",
        active: true,
        messageBn: "নিম্নাঞ্চলে বন্যার ঝুঁকি বেড়েছে। জল নিষ্কাশন নিশ্চিত করুন।",
        messageEn: "Flood risk increased in low-lying areas. Ensure water drainage.",
      },
    ],
    irrigation: {
      needed: false,
      moistureLevel: 88,
      messageBn: "আজ সেচ দেওয়ার প্রয়োজন নেই, মাটিতে যথেষ্ট আদ্রতা আছে",
      messageEn: "No irrigation needed today, soil moisture is sufficient",
    },
  },
};

/** Local mock dataset (used when OpenWeather key is missing or API fails). */
export async function fetchMockWeatherData(
  farmId: string,
  coords?: { lat?: number; lon?: number }
): Promise<WeatherResponse> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  const base =
    weatherByFarm[farmId] ??
    weatherByFarm["farm-1"] ??
    Object.values(weatherByFarm)[0];
  if (!base) throw new Error("Farm not found");
  if (
    typeof coords?.lat === "number" &&
    typeof coords?.lon === "number" &&
    Number.isFinite(coords.lat) &&
    Number.isFinite(coords.lon)
  ) {
    return { ...base, lat: coords.lat, lon: coords.lon };
  }
  return base;
}

/**
 * Prefers live OpenWeather via `/api/weather`.
 * Falls back to mock data so the UI never breaks in production.
 */
export async function fetchWeatherData(
  farmId: string,
  coords?: { lat?: number; lon?: number }
): Promise<WeatherResponse> {
  try {
    const params = new URLSearchParams({ farmId });
    if (typeof coords?.lat === "number") params.set("lat", String(coords.lat));
    if (typeof coords?.lon === "number") params.set("lon", String(coords.lon));
    const response = await fetch(`/api/weather?${params.toString()}`, {
      credentials: "same-origin",
    });
    if (response.ok) {
      const payload = (await response.json()) as { weather?: WeatherResponse };
      if (payload.weather) return payload.weather;
    }
  } catch {
    // network / API unavailable
  }

  return fetchMockWeatherData(farmId, coords);
}
