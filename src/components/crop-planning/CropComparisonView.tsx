"use client";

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
import type { CropRecommendation } from "@/components/crop-planning/crop-planning-data";
import { formatCurrency } from "@/components/farms/farm-utils";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber, formatPercent } from "@/lib/format-date";

interface CropComparisonViewProps {
  crops: CropRecommendation[];
}

function riskLevel(crop: CropRecommendation): "low" | "medium" | "high" {
  if (crop.riskFactors.length >= 2) return "high";
  if (crop.riskFactors.length === 1) return "medium";
  return "low";
}

const RISK_KEYS = {
  low: "cropPlanning.riskLow",
  medium: "cropPlanning.riskMedium",
  high: "cropPlanning.riskHigh",
} as const;

export function CropComparisonView({ crops }: CropComparisonViewProps) {
  const { lang, t } = useLanguage();

  const rows = [
    {
      key: "cost",
      label: t("cropPlanning.compareCost"),
      getValue: (c: CropRecommendation) => formatCurrency(c.estimatedCost, lang),
    },
    {
      key: "yield",
      label: t("cropPlanning.compareYield"),
      getValue: (c: CropRecommendation) => {
        const unit = lang === "bn" ? c.expectedYield.unit.bn : c.expectedYield.unit.en;
        return `${formatNumber(c.expectedYield.value, lang)} ${unit}`;
      },
    },
    {
      key: "profit",
      label: t("cropPlanning.compareProfit"),
      getValue: (c: CropRecommendation) => formatCurrency(c.estimatedProfit, lang),
      highlight: true,
    },
    {
      key: "roi",
      label: t("cropPlanning.compareRoi"),
      getValue: (c: CropRecommendation) => formatPercent(c.roi, lang),
    },
    {
      key: "match",
      label: t("cropPlanning.compareMatch"),
      getValue: (c: CropRecommendation) => formatPercent(c.matchScore, lang),
    },
    {
      key: "risk",
      label: t("cropPlanning.compareRisk"),
      getValue: (c: CropRecommendation) => t(RISK_KEYS[riskLevel(c)]),
    },
  ];

  return (
    <div className="overflow-x-auto rounded-xl border border-krishi-mist dark:border-krishi-dark-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="min-w-[120px] sticky left-0 bg-white dark:bg-krishi-dark-surface">
              {t("cropPlanning.compareMetric")}
            </TableHead>
            {crops.map((crop) => (
              <TableHead key={crop.id} className="min-w-[140px] text-center">
                <span className="mr-1" aria-hidden>
                  {crop.icon}
                </span>
                {lang === "bn" ? crop.cropName.bn : crop.cropName.en}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.key}>
              <TableCell className="sticky left-0 bg-white font-medium dark:bg-krishi-dark-surface">
                {row.label}
              </TableCell>
              {crops.map((crop) => (
                <TableCell
                  key={crop.id}
                  className={
                    row.highlight
                      ? "text-center font-mono font-bold text-krishi-sprout"
                      : "text-center font-mono text-sm"
                  }
                >
                  {row.key === "risk" && riskLevel(crop) !== "low" ? (
                    <Badge variant="warning" className="gap-1">
                      <AlertTriangle className="h-3 w-3" aria-hidden />
                      {row.getValue(crop)}
                    </Badge>
                  ) : (
                    row.getValue(crop)
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
