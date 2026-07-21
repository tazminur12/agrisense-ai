"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { LAND_UNIT_KEYS } from "@/components/farms/farm-utils";
import { formatCurrency } from "@/components/farms/farm-utils";
import {
  planningLocations,
  type SavedCropPlan,
  type Season,
} from "@/components/crop-planning/crop-planning-data";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber, formatShortDate } from "@/lib/format-date";
import type { TranslationKey } from "@/lib/translations";

const SEASON_KEYS: Record<Season, TranslationKey> = {
  kharif1: "cropPlanning.seasonKharif1",
  kharif2: "cropPlanning.seasonKharif2",
  rabi: "cropPlanning.seasonRabi",
};

interface CropPlanningHistoryProps {
  plans: SavedCropPlan[];
}

export function CropPlanningHistory({ plans }: CropPlanningHistoryProps) {
  const { lang, t } = useLanguage();

  if (plans.length === 0) {
    return (
      <p className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
        {t("cropPlanning.noPreviousPlans")}
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-krishi-mist dark:border-krishi-dark-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t("cropPlanning.colDate")}</TableHead>
            <TableHead>{t("cropPlanning.colFarm")}</TableHead>
            <TableHead>{t("cropPlanning.location")}</TableHead>
            <TableHead>{t("cropPlanning.colLand")}</TableHead>
            <TableHead>{t("cropPlanning.season")}</TableHead>
            <TableHead>{t("cropPlanning.colCrop")}</TableHead>
            <TableHead className="text-right">{t("cropPlanning.estimatedProfit")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {plans.map((plan) => {
            const loc = planningLocations.find((l) => l.id === plan.locationId);
            const locationLabel = loc
              ? `${lang === "bn" ? loc.upazilaBn : loc.upazilaEn}, ${lang === "bn" ? loc.districtBn : loc.districtEn}`
              : "—";
            const cropLabel =
              lang === "bn" ? plan.chosenCrop.bn : plan.chosenCrop.en;

            return (
              <TableRow key={plan.id}>
                <TableCell className="whitespace-nowrap">
                  {formatShortDate(plan.createdAt, lang)}
                </TableCell>
                <TableCell className="max-w-[120px] truncate">
                  {plan.farmName ?? "—"}
                </TableCell>
                <TableCell className="max-w-[160px] truncate">{locationLabel}</TableCell>
                <TableCell className="font-mono text-sm whitespace-nowrap">
                  {formatNumber(plan.landSize, lang)}{" "}
                  {t(LAND_UNIT_KEYS[plan.landUnit])}
                </TableCell>
                <TableCell className="whitespace-nowrap">
                  {t(SEASON_KEYS[plan.season])}
                </TableCell>
                <TableCell>{cropLabel}</TableCell>
                <TableCell className="text-right font-mono font-semibold text-krishi-sprout">
                  {formatCurrency(plan.estimatedProfit, lang)}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
