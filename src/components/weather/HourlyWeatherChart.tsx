"use client";

import { useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";
import type { HourlyForecast } from "@/components/weather/weather-data";
import { formatHourLabel } from "@/components/weather/weather-utils";
import { cn } from "@/lib/utils";

type ChartView = "temperature" | "rain";

interface HourlyWeatherChartProps {
  hourly: HourlyForecast[];
  isLoading?: boolean;
}

export function HourlyWeatherChart({ hourly, isLoading }: HourlyWeatherChartProps) {
  const { lang, t } = useLanguage();
  const [view, setView] = useState<ChartView>("temperature");

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-48" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-[240px] w-full rounded-lg" />
        </CardContent>
      </Card>
    );
  }

  const chartData = hourly.slice(0, 24).map((hour) => ({
    label: formatHourLabel(hour.dt, lang),
    temp: Math.round(hour.temp),
    rain: Math.round(hour.pop * 100),
  }));

  const dataKey = view === "temperature" ? "temp" : "rain";
  const strokeColor =
    view === "temperature" ? "var(--krishi-leaf)" : "var(--krishi-canopy)";
  const yDomain: [number, number] =
    view === "temperature" ? [20, 40] : [0, 100];

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle className="text-base md:text-lg">
          {t("weather.hourlyForecast")}
        </CardTitle>
        <div className="flex gap-2" role="group" aria-label={t("weather.chartToggle")}>
          <ToggleButton
            active={view === "temperature"}
            onClick={() => setView("temperature")}
            label={t("weather.temperature")}
          />
          <ToggleButton
            active={view === "rain"}
            onClick={() => setView("rain")}
            label={t("weather.rainProbability")}
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[240px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--krishi-mist)"
                vertical={false}
              />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 11, fill: "var(--krishi-ink)" }}
                axisLine={false}
                tickLine={false}
                interval={3}
                dy={8}
              />
              <YAxis
                domain={yDomain}
                tick={{ fontSize: 11, fill: "var(--krishi-ink)" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) =>
                  view === "rain"
                    ? `${formatNumber(v, lang)}%`
                    : `${formatNumber(v, lang)}°`
                }
                width={40}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const item = payload[0].payload as (typeof chartData)[number];
                  return (
                    <div className="rounded-lg border border-krishi-mist bg-white px-3 py-2 text-sm shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
                      <p className="font-medium">{item.label}</p>
                      <p className="text-krishi-leaf">
                        {view === "temperature"
                          ? `${t("weather.temperature")}: ${formatNumber(item.temp, lang)}${t("dashboard.celsius")}`
                          : `${t("weather.rainProbability")}: ${formatNumber(item.rain, lang)}%`}
                      </p>
                    </div>
                  );
                }}
              />
              <Line
                type="monotone"
                dataKey={dataKey}
                stroke={strokeColor}
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5, fill: "var(--krishi-sun)" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

function ToggleButton({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <Button
      type="button"
      size="sm"
      variant={active ? "default" : "secondary"}
      onClick={onClick}
      className={cn("min-h-[40px]", !active && "font-normal")}
      aria-pressed={active}
    >
      {label}
    </Button>
  );
}
