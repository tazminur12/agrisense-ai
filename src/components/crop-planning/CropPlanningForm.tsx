"use client";

import { MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LAND_UNIT_KEYS, SOIL_TYPE_KEYS } from "@/components/farms/farm-utils";
import type { LandUnit, SoilType } from "@/components/farms/farms-data";
import {
  planningLocations,
  type CropPlanningInput,
  type Season,
} from "@/components/crop-planning/crop-planning-data";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

const SEASONS: Season[] = ["kharif1", "kharif2", "rabi"];
const SEASON_KEYS = {
  kharif1: "cropPlanning.seasonKharif1",
  kharif2: "cropPlanning.seasonKharif2",
  rabi: "cropPlanning.seasonRabi",
} as const;

const LAND_UNITS: LandUnit[] = ["bigha", "acre", "hectare"];
const SOIL_TYPES: SoilType[] = ["clay", "sandy", "loam"];

interface CropPlanningFormProps {
  value: CropPlanningInput;
  onChange: (value: CropPlanningInput) => void;
  onSubmit: () => void;
  disabled?: boolean;
  error?: string | null;
}

export function CropPlanningForm({
  value,
  onChange,
  onSubmit,
  disabled,
  error,
}: CropPlanningFormProps) {
  const { lang, t } = useLanguage();

  const update = <K extends keyof CropPlanningInput>(
    key: K,
    val: CropPlanningInput[K]
  ) => onChange({ ...value, [key]: val });

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">{t("cropPlanning.formTitle")}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="plan-location" className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-krishi-leaf" aria-hidden />
            {t("cropPlanning.location")}
          </Label>
          <Select
            value={value.locationId}
            onValueChange={(id) => update("locationId", id)}
            disabled={disabled}
          >
            <SelectTrigger id="plan-location">
              <SelectValue placeholder={t("cropPlanning.selectLocation")} />
            </SelectTrigger>
            <SelectContent>
              {planningLocations.map((loc) => (
                <SelectItem key={loc.id} value={loc.id}>
                  {lang === "bn" ? loc.upazilaBn : loc.upazilaEn}
                  {" — "}
                  {lang === "bn" ? loc.districtBn : loc.districtEn}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="plan-land-size">{t("cropPlanning.landSize")}</Label>
            <Input
              id="plan-land-size"
              type="number"
              min={0}
              step="0.1"
              inputMode="decimal"
              value={value.landSize || ""}
              onChange={(e) => update("landSize", parseFloat(e.target.value) || 0)}
              disabled={disabled}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="plan-land-unit">{t("farms.landUnit")}</Label>
            <Select
              value={value.landUnit}
              onValueChange={(u) => update("landUnit", u as LandUnit)}
              disabled={disabled}
            >
              <SelectTrigger id="plan-land-unit">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LAND_UNITS.map((unit) => (
                  <SelectItem key={unit} value={unit}>
                    {t(LAND_UNIT_KEYS[unit])}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label>{t("cropPlanning.season")}</Label>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label={t("cropPlanning.season")}
          >
            {SEASONS.map((season) => (
              <button
                key={season}
                type="button"
                disabled={disabled}
                onClick={() => update("season", season)}
                className={cn(
                  "min-h-[44px] rounded-xl border px-3 py-2 text-sm font-medium transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
                  value.season === season
                    ? "border-krishi-canopy bg-krishi-canopy text-white dark:border-krishi-leaf dark:bg-krishi-leaf dark:text-krishi-dark-bg"
                    : "border-krishi-mist bg-white text-krishi-ink/70 hover:border-krishi-leaf/50 dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:text-krishi-dark-text/70"
                )}
              >
                {t(SEASON_KEYS[season])}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="plan-soil">{t("cropPlanning.soilTypeOptional")}</Label>
            <Select
              value={value.soilType ?? ""}
              onValueChange={(s) =>
                update("soilType", s ? (s as SoilType) : undefined)
              }
              disabled={disabled}
            >
              <SelectTrigger id="plan-soil">
                <SelectValue placeholder={t("cropPlanning.soilOptional")} />
              </SelectTrigger>
              <SelectContent>
                {SOIL_TYPES.map((soil) => (
                  <SelectItem key={soil} value={soil}>
                    {t(SOIL_TYPE_KEYS[soil])}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="plan-budget">{t("cropPlanning.budget")}</Label>
            <Input
              id="plan-budget"
              type="number"
              min={0}
              step="1000"
              inputMode="numeric"
              placeholder={t("cropPlanning.budgetPlaceholder")}
              value={value.budget ?? ""}
              onChange={(e) => {
                const v = e.target.value;
                update("budget", v ? parseFloat(v) : undefined);
              }}
              disabled={disabled}
            />
          </div>
        </div>

        {error && (
          <p className="text-sm text-krishi-danger" role="alert">
            {error}
          </p>
        )}

        <Button
          type="button"
          size="lg"
          className="w-full sm:w-auto sm:min-w-[220px]"
          disabled={disabled}
          onClick={onSubmit}
        >
          {t("cropPlanning.analyze")}
        </Button>
      </CardContent>
    </Card>
  );
}
