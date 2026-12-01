import { NextResponse, type NextRequest } from "next/server";
import {
  farmLocations,
  type WeatherAlert,
  type WeatherCondition,
  type WeatherResponse,
} from "@/components/weather/weather-data";

function buildIrrigation(
  humidity: number,
  rainPop: number
): WeatherResponse["irrigation"] {
  const needed = humidity < 55 && rainPop < 0.4;
  return {
    needed,
    moistureLevel: Math.max(20, Math.min(95, Math.round(humidity))),
    messageBn: needed
      ? "মাটি শুষ্ক — আজ সেচ দেওয়ার পরামর্শ দেওয়া হচ্ছে।"
      : "আজ সেচ দেওয়ার প্রয়োজন নেই, মাটিতে যথেষ্ট আদ্রতা আছে।",
    messageEn: needed
      ? "Soil looks dry — irrigation is recommended today."
      : "No irrigation needed today; soil moisture looks sufficient.",
  };
}

function buildAlerts(
  rainPop: number,
  weatherMain: string
): WeatherAlert[] {
  const alerts: WeatherAlert[] = [];
  if (rainPop >= 0.6 || /rain|thunder/i.test(weatherMain)) {
    alerts.push({
      type: "rain",
      severity: rainPop >= 0.8 ? "warning" : "watch",
      active: true,
      messageBn: "আগামী ঘণ্টাগুলোতে বৃষ্টির সম্ভাবনা আছে। মাঠের কাজ পরিকল্পনা করুন।",
      messageEn: "Rain is likely in the coming hours. Plan field work accordingly.",
    });
  }
  return alerts;
}

function mapCondition(w: {
  id: number;
  main: string;
  description: string;
  icon: string;
}): WeatherCondition[] {
  return [
    {
      id: w.id,
      main: w.main,
      description: w.description,
      icon: w.icon,
    },
  ];
}

async function fetchLiveWeather(
  lat: number,
  lon: number,
  apiKey: string
): Promise<WeatherResponse> {
  const [currentRes, forecastRes] = await Promise.all([
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`,
      { next: { revalidate: 600 } }
    ),
    fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`,
      { next: { revalidate: 600 } }
    ),
  ]);

  if (!currentRes.ok || !forecastRes.ok) {
    throw new Error("openweather_failed");
  }

  const currentJson = (await currentRes.json()) as {
    dt: number;
    main: { temp: number; feels_like: number; humidity: number };
    wind: { speed: number };
    weather: Array<{ id: number; main: string; description: string; icon: string }>;
  };

  const forecastJson = (await forecastRes.json()) as {
    list: Array<{
      dt: number;
      main: { temp: number; temp_min: number; temp_max: number };
      pop: number;
      weather: Array<{ id: number; main: string; description: string; icon: string }>;
    }>;
  };

  const hourly = forecastJson.list.slice(0, 24).map((item) => ({
    dt: item.dt,
    temp: item.main.temp,
    pop: item.pop ?? 0,
  }));

  const byDay = new Map<
    string,
    {
      dt: number;
      min: number;
      max: number;
      pop: number;
      weather: WeatherCondition[];
    }
  >();

  for (const item of forecastJson.list) {
    const dayKey = new Date(item.dt * 1000).toISOString().slice(0, 10);
    const existing = byDay.get(dayKey);
    const weather = mapCondition(item.weather[0]!);
    if (!existing) {
      byDay.set(dayKey, {
        dt: item.dt,
        min: item.main.temp_min,
        max: item.main.temp_max,
        pop: item.pop ?? 0,
        weather,
      });
    } else {
      existing.min = Math.min(existing.min, item.main.temp_min);
      existing.max = Math.max(existing.max, item.main.temp_max);
      existing.pop = Math.max(existing.pop, item.pop ?? 0);
    }
  }

  const daily = Array.from(byDay.values())
    .slice(0, 7)
    .map((d) => ({
      dt: d.dt,
      temp: { min: d.min, max: d.max },
      weather: d.weather,
      pop: d.pop,
    }));

  const rainPop = hourly[0]?.pop ?? 0;
  const weatherMain = currentJson.weather[0]?.main ?? "";

  return {
    lat,
    lon,
    timezone: "Asia/Dhaka",
    current: {
      dt: currentJson.dt,
      temp: currentJson.main.temp,
      feels_like: currentJson.main.feels_like,
      humidity: currentJson.main.humidity,
      wind_speed: currentJson.wind.speed,
      weather: mapCondition(currentJson.weather[0]!),
    },
    hourly,
    daily,
    alerts: buildAlerts(rainPop, weatherMain),
    irrigation: buildIrrigation(currentJson.main.humidity, rainPop),
  };
}

export async function GET(request: NextRequest) {
  const farmId = request.nextUrl.searchParams.get("farmId")?.trim();
  if (!farmId) {
    return NextResponse.json({ error: "farm_required" }, { status: 400 });
  }

  const known = farmLocations.find((f) => f.id === farmId);
  const latParam = Number(request.nextUrl.searchParams.get("lat"));
  const lonParam = Number(request.nextUrl.searchParams.get("lon"));
  const lat =
    Number.isFinite(latParam) && Math.abs(latParam) <= 90
      ? latParam
      : known?.lat;
  const lon =
    Number.isFinite(lonParam) && Math.abs(lonParam) <= 180
      ? lonParam
      : known?.lon;

  if (typeof lat !== "number" || typeof lon !== "number") {
    return NextResponse.json({ error: "farm_not_found" }, { status: 404 });
  }

  const apiKey = process.env.OPENWEATHER_API_KEY?.trim();

  if (apiKey) {
    try {
      const live = await fetchLiveWeather(lat, lon, apiKey);
      return NextResponse.json({ weather: live, source: "openweather" });
    } catch {
      // Fall through to mock so the page never hard-fails
    }
  }

  const { fetchMockWeatherData } = await import(
    "@/components/weather/weather-data"
  );
  const weather = await fetchMockWeatherData(farmId, { lat, lon });
  return NextResponse.json({
    weather,
    source: apiKey ? "mock_fallback" : "mock",
  });
}
