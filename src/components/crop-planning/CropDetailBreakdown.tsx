"use client";

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency } from "@/components/farms/farm-utils";
import { PIE_COLORS } from "@/components/farms/farm-utils";
import type { CropRecommendation } from "@/components/crop-planning/crop-planning-data";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";

const COST_KEYS = [
  { key: "seeds" as const, labelKey: "cropPlanning.seeds" as const },
  { key: "fertilizer" as const, labelKey: "cropPlanning.fertilizer" as const },
  { key: "labor" as const, labelKey: "cropPlanning.labor" as const },
  { key: "pesticide" as const, labelKey: "cropPlanning.pesticide" as const },
  { key: "irrigation" as const, labelKey: "cropPlanning.irrigation" as const },
];

interface CropDetailBreakdownProps {
  crop: CropRecommendation;
}

export function CropDetailBreakdown({ crop }: CropDetailBreakdownProps) {
  const { lang, t } = useLanguage();

  const chartData = COST_KEYS.map(({ key, labelKey }, i) => ({
    name: t(labelKey),
    value: crop.costBreakdown[key],
    fill: PIE_COLORS[i % PIE_COLORS.length],
  }));

  const { plantingWeek, careWeeks, harvestWeek } = crop.timeline;
  const totalWeeks = plantingWeek + careWeeks + harvestWeek;

  return (
    <div className="space-y-6 border-t border-krishi-mist pt-5 dark:border-krishi-dark-border">
      <div>
        <h4 className="mb-3 text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
          {t("cropPlanning.costBreakdown")}
        </h4>
        <div className="h-8 w-full overflow-hidden rounded-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={[{ ...crop.costBreakdown, name: "cost" }]}
              layout="vertical"
              margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
            >
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" hide />
              <Tooltip
                formatter={(value) => formatCurrency(Number(value ?? 0), lang)}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid var(--krishi-mist)",
                  fontSize: "12px",
                }}
              />
              {COST_KEYS.map(({ key }, i) => (
                <Bar
                  key={key}
                  dataKey={key}
                  stackId="cost"
                  fill={PIE_COLORS[i % PIE_COLORS.length]}
                  radius={
                    i === 0
                      ? [4, 0, 0, 4]
                      : i === COST_KEYS.length - 1
                        ? [0, 4, 4, 0]
                        : [0, 0, 0, 0]
                  }
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-3 overflow-x-auto rounded-xl border border-krishi-mist dark:border-krishi-dark-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("cropPlanning.costItem")}</TableHead>
                <TableHead className="text-right">{t("cropPlanning.amount")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {chartData.map((row) => (
                <TableRow key={row.name}>
                  <TableCell className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: row.fill }}
                      aria-hidden
                    />
                    {row.name}
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    {formatCurrency(row.value, lang)}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell className="font-semibold">{t("cropPlanning.totalCost")}</TableCell>
                <TableCell className="text-right font-mono font-semibold">
                  {formatCurrency(crop.estimatedCost, lang)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
          {t("cropPlanning.timeline")}
        </h4>
        <div className="relative px-2 py-4">
          <div
            aria-hidden
            className="absolute left-4 right-4 top-1/2 h-1 -translate-y-1/2 rounded-full bg-krishi-mist dark:bg-krishi-dark-border"
          />
          <div className="relative flex justify-between">
            {[
              { label: t("cropPlanning.planting"), week: plantingWeek },
              { label: t("cropPlanning.care"), week: careWeeks },
              { label: t("cropPlanning.harvest"), week: harvestWeek },
            ].map((phase, i) => (
              <div key={phase.label} className="flex flex-col items-center gap-1.5">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-krishi-leaf bg-white text-xs font-bold text-krishi-canopy dark:bg-krishi-dark-surface dark:text-krishi-sprout"
                >
                  {formatNumber(i + 1, lang)}
                </div>
                <span className="text-xs font-medium text-krishi-ink dark:text-krishi-dark-text">
                  {phase.label}
                </span>
                <span className="font-mono text-[10px] text-krishi-ink/60 dark:text-krishi-dark-text/60">
                  {formatNumber(phase.week, lang)} {t("cropPlanning.weeks")}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-center font-mono text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {t("cropPlanning.totalDuration")}: {formatNumber(totalWeeks, lang)}{" "}
            {t("cropPlanning.weeks")}
          </p>
        </div>
      </div>

      {crop.riskFactors.length > 0 && (
        <div>
          <h4 className="mb-2 text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
            {t("cropPlanning.riskFactors")}
          </h4>
          <div className="flex flex-wrap gap-2">
            {crop.riskFactors.map((risk) => (
              <Badge key={risk.en} variant="warning" className="gap-1">
                <AlertTriangle className="h-3 w-3" aria-hidden />
                {lang === "bn" ? risk.bn : risk.en}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
