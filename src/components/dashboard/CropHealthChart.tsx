"use client";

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
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber, formatShortDate } from "@/lib/format-date";
import type { CropHealthPoint } from "@/components/dashboard/dashboard-data";

interface CropHealthChartProps {
  data: CropHealthPoint[];
  isLoading?: boolean;
}

export function CropHealthChart({ data, isLoading }: CropHealthChartProps) {
  const { lang, t } = useLanguage();

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-48" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-[220px] w-full rounded-lg" />
        </CardContent>
      </Card>
    );
  }

  const chartData = data.map((point) => ({
    ...point,
    label: formatShortDate(point.date, lang),
    score: point.score,
  }));

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base md:text-lg">
          {t("dashboard.cropHealthTrend")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[220px] w-full" aria-hidden>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--krishi-mist)"
                vertical={false}
              />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 12, fill: "var(--krishi-ink)" }}
                axisLine={false}
                tickLine={false}
                dy={8}
              />
              <YAxis
                domain={[60, 100]}
                tick={{ fontSize: 12, fill: "var(--krishi-ink)" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value: number) => formatNumber(value, lang)}
                width={36}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const item = payload[0].payload as (typeof chartData)[number];
                  return (
                    <div className="rounded-lg border border-krishi-mist bg-white px-3 py-2 text-sm shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
                      <p className="font-medium text-krishi-ink dark:text-krishi-dark-text">
                        {item.label}
                      </p>
                      <p className="text-krishi-leaf">
                        {t("dashboard.cropHealthScore")}:{" "}
                        {formatNumber(item.score, lang)}
                      </p>
                    </div>
                  );
                }}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="var(--krishi-leaf)"
                strokeWidth={2.5}
                dot={{ r: 4, fill: "var(--krishi-canopy)", strokeWidth: 0 }}
                activeDot={{ r: 6, fill: "var(--krishi-sun)" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
