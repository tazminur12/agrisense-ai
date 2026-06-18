import type { LucideIcon } from "lucide-react";
import {
  Sun,
  Cloud,
  CloudRain,
  CloudLightning,
  CloudFog,
  CloudDrizzle,
} from "lucide-react";
import type { Language } from "@/types";
import type { WeatherCondition } from "@/components/weather/weather-data";

const CONDITION_LABELS: Record<string, { bn: string; en: string }> = {
  Clear: { bn: "পরিষ্কার", en: "Clear" },
  Clouds: { bn: "মেঘলা", en: "Cloudy" },
  Rain: { bn: "বৃষ্টি", en: "Rainy" },
  Drizzle: { bn: "গুঁড়ি গুঁড়ি বৃষ্টি", en: "Drizzle" },
  Thunderstorm: { bn: "বজ্রবৃষ্টি", en: "Thunderstorm" },
  Snow: { bn: "তুষারপাত", en: "Snow" },
  Mist: { bn: "কুয়াশা", en: "Misty" },
  Fog: { bn: "কুয়াশা", en: "Foggy" },
  Haze: { bn: "ধোঁয়াশা", en: "Hazy" },
};

const BN_DAYS = ["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহ", "শুক্র", "শনি"] as const;
const EN_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

export function getConditionLabel(main: string, lang: Language): string {
  const label = CONDITION_LABELS[main];
  if (!label) return main;
  return lang === "bn" ? label.bn : label.en;
}

export function getWeatherIcon(main: string): LucideIcon {
  switch (main) {
    case "Clear":
      return Sun;
    case "Clouds":
      return Cloud;
    case "Rain":
      return CloudRain;
    case "Drizzle":
      return CloudDrizzle;
    case "Thunderstorm":
      return CloudLightning;
    case "Mist":
    case "Fog":
    case "Haze":
      return CloudFog;
    default:
      return Cloud;
  }
}

export function getHeroGradient(main: string): string {
  switch (main) {
    case "Clear":
      return "from-krishi-sun/40 via-krishi-rice to-krishi-sprout/20 dark:from-krishi-sun/20 dark:via-krishi-dark-surface dark:to-krishi-canopy/30";
    case "Rain":
    case "Drizzle":
    case "Thunderstorm":
      return "from-slate-400/50 via-slate-300/30 to-krishi-mist dark:from-slate-700/40 dark:via-krishi-dark-surface dark:to-slate-900/50";
    case "Clouds":
    default:
      return "from-krishi-mist via-krishi-rice to-slate-200/60 dark:from-krishi-dark-border dark:via-krishi-dark-surface dark:to-slate-800/40";
  }
}

export function getDayName(unixSeconds: number, lang: Language, isToday = false): string {
  if (isToday) {
    return lang === "bn" ? "আজ" : "Today";
  }
  const dayIndex = new Date(unixSeconds * 1000).getDay();
  return lang === "bn" ? BN_DAYS[dayIndex] : EN_DAYS[dayIndex];
}

export function getPrimaryCondition(weather: WeatherCondition[]): string {
  return weather[0]?.main ?? "Clouds";
}

export function formatWindSpeed(speedMs: number, lang: Language): string {
  const kmh = Math.round(speedMs * 3.6);
  const unit = lang === "bn" ? " কিমি/ঘণ্টা" : " km/h";
  const digits =
    lang === "bn"
      ? String(kmh).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)])
      : String(kmh);
  return `${digits}${unit}`;
}

export function formatHourLabel(unixSeconds: number, lang: Language): string {
  const date = new Date(unixSeconds * 1000);
  const hours = date.getHours();
  const suffix = lang === "bn" ? "টা" : ":00";
  const display =
    lang === "bn"
      ? String(hours).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)])
      : String(hours).padStart(2, "0");
  return lang === "bn" ? `${display}${suffix}` : `${display}${suffix}`;
}
