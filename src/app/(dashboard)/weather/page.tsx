"use client";

import { useCallback, useEffect, useState } from "react";
import { CloudSun } from "lucide-react";
import { LocationSelector } from "@/components/weather/LocationSelector";
import { CurrentWeatherHero } from "@/components/weather/CurrentWeatherHero";
import { ForecastStrip } from "@/components/weather/ForecastStrip";
import { WeatherAlertCards } from "@/components/weather/WeatherAlertCards";
import { IrrigationSuggestionCard } from "@/components/weather/IrrigationSuggestionCard";
import { HourlyWeatherChart } from "@/components/weather/HourlyWeatherChart";
import {
  farmLocations,
  fetchWeatherData,
  type WeatherResponse,
} from "@/components/weather/weather-data";
import { useLanguage } from "@/hooks/useLanguage";

export default function WeatherPage() {
  const { t } = useLanguage();
  const [farmId, setFarmId] = useState(farmLocations[0]?.id ?? "");
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadWeather = useCallback(async (id: string) => {
    setIsLoading(true);
    try {
      const data = await fetchWeatherData(id);
      setWeather(data);
    } catch {
      setWeather(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (farmId) loadWeather(farmId);
  }, [farmId, loadWeather]);

  return (
    <div className="space-y-8">
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-canopy/10 dark:bg-krishi-leaf/15">
            <CloudSun className="h-5 w-5 text-krishi-canopy dark:text-krishi-sprout" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text md:text-3xl">
              {t("pages.weather")}
            </h1>
            <p className="mt-1 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70 md:text-base">
              {t("pages.weatherDesc")}
            </p>
          </div>
        </div>

        <LocationSelector
          locations={farmLocations}
          value={farmId}
          onChange={setFarmId}
          disabled={isLoading}
        />
      </header>

      <CurrentWeatherHero current={weather?.current ?? null} isLoading={isLoading} />

      {weather && !isLoading && <WeatherAlertCards alerts={weather.alerts} />}

      <ForecastStrip daily={weather?.daily ?? []} isLoading={isLoading} />

      <div className="grid gap-6 lg:grid-cols-2">
        <IrrigationSuggestionCard
          irrigation={weather?.irrigation ?? null}
          isLoading={isLoading}
        />
        <HourlyWeatherChart hourly={weather?.hourly ?? []} isLoading={isLoading} />
      </div>
    </div>
  );
}
