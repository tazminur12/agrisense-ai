"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CloudSun } from "lucide-react";
import { LocationSelector } from "@/components/weather/LocationSelector";
import { CurrentWeatherHero } from "@/components/weather/CurrentWeatherHero";
import { ForecastStrip } from "@/components/weather/ForecastStrip";
import { WeatherAlertCards } from "@/components/weather/WeatherAlertCards";
import { IrrigationSuggestionCard } from "@/components/weather/IrrigationSuggestionCard";
import { HourlyWeatherChart } from "@/components/weather/HourlyWeatherChart";
import { FarmMapBoard } from "@/components/farms/FarmMapBoard";
import {
  farmLocations,
  fetchWeatherData,
  type FarmLocation,
  type WeatherResponse,
} from "@/components/weather/weather-data";
import { useFarms } from "@/context/FarmsContext";
import { farmsToWeatherLocations } from "@/lib/geo/farm-geo";
import { useLanguage } from "@/hooks/useLanguage";
import { Skeleton } from "@/components/ui/skeleton";

function WeatherPageInner() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const { farms } = useFarms();

  const locations = useMemo<FarmLocation[]>(() => {
    const fromFarms = farmsToWeatherLocations(farms);
    return fromFarms.length > 0 ? fromFarms : farmLocations;
  }, [farms]);

  const queryFarmId = searchParams.get("farmId");
  const [farmId, setFarmId] = useState(
    () =>
      (queryFarmId && locations.some((l) => l.id === queryFarmId)
        ? queryFarmId
        : locations[0]?.id) ?? ""
  );
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!locations.length) return;
    if (queryFarmId && locations.some((l) => l.id === queryFarmId)) {
      setFarmId(queryFarmId);
      return;
    }
    if (!locations.some((l) => l.id === farmId)) {
      setFarmId(locations[0].id);
    }
  }, [locations, queryFarmId, farmId]);

  const selectedLocation = locations.find((l) => l.id === farmId);

  const loadWeather = useCallback(
    async (id: string, lat?: number, lon?: number) => {
      setIsLoading(true);
      try {
        const data = await fetchWeatherData(
          id,
          typeof lat === "number" && typeof lon === "number"
            ? { lat, lon }
            : undefined
        );
        setWeather(data);
      } catch {
        setWeather(null);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    if (!farmId) return;
    void loadWeather(farmId, selectedLocation?.lat, selectedLocation?.lon);
  }, [farmId, selectedLocation?.lat, selectedLocation?.lon, loadWeather]);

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
          locations={locations}
          value={farmId}
          onChange={setFarmId}
          disabled={isLoading}
        />
      </header>

      {farms.length > 0 && (
        <FarmMapBoard
          farms={farms}
          selectedId={farmId}
          onSelect={setFarmId}
          compact
        />
      )}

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

export default function WeatherPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <Skeleton className="h-16 w-full max-w-md rounded-xl" />
          <Skeleton className="h-48 w-full rounded-xl" />
          <Skeleton className="h-32 w-full rounded-xl" />
        </div>
      }
    >
      <WeatherPageInner />
    </Suspense>
  );
}
