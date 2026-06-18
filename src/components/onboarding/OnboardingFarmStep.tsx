"use client";

import { useState } from "react";
import { Loader2, MapPin } from "lucide-react";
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
import { LAND_UNIT_KEYS } from "@/components/farms/farm-utils";
import type { LandUnit } from "@/components/farms/farms-data";
import type { OnboardingFarmData } from "@/lib/onboarding";
import { useLanguage } from "@/hooks/useLanguage";
import { toast } from "sonner";

const LAND_UNITS: LandUnit[] = ["bigha", "acre", "hectare"];

interface OnboardingFarmStepProps {
  value: OnboardingFarmData;
  onChange: (value: OnboardingFarmData) => void;
  onNext: () => void;
  onSkip: () => void;
}

export function OnboardingFarmStep({
  value,
  onChange,
  onNext,
  onSkip,
}: OnboardingFarmStepProps) {
  const { lang, t } = useLanguage();
  const [detecting, setDetecting] = useState(false);

  const update = <K extends keyof OnboardingFarmData>(
    key: K,
    val: OnboardingFarmData[K]
  ) => onChange({ ...value, [key]: val, skipped: false });

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      toast.error(t("onboarding.geolocationUnsupported"));
      return;
    }

    setDetecting(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const coords = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
        update(
          "location",
          lang === "bn"
            ? `${t("onboarding.detectedLocationLabel")} (${coords})`
            : `${t("onboarding.detectedLocationLabel")} (${coords})`
        );
        setDetecting(false);
      },
      () => {
        toast.error(t("onboarding.geolocationFailed"));
        setDetecting(false);
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  };

  const canProceed =
    value.name.trim().length >= 2 &&
    value.location.trim().length >= 2 &&
    value.landSize > 0;

  return (
    <div className="space-y-6">
      <div className="text-center sm:text-left">
        <h2 className="text-xl font-semibold text-krishi-ink dark:text-krishi-dark-text">
          {t("onboarding.farmTitle")}
        </h2>
        <p className="mt-2 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
          {t("onboarding.farmSubtitle")}
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="onboard-farm-name">{t("onboarding.farmName")}</Label>
          <Input
            id="onboard-farm-name"
            value={value.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder={t("onboarding.farmNamePlaceholder")}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="onboard-farm-location">{t("onboarding.location")}</Label>
          <div className="flex gap-2">
            <Input
              id="onboard-farm-location"
              value={value.location}
              onChange={(e) => update("location", e.target.value)}
              placeholder={t("onboarding.locationPlaceholder")}
              className="flex-1"
            />
            <Button
              type="button"
              variant="outline"
              className="min-h-[44px] shrink-0 gap-2"
              onClick={handleDetectLocation}
              disabled={detecting}
            >
              {detecting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              ) : (
                <MapPin className="h-4 w-4" aria-hidden />
              )}
              <span className="hidden sm:inline">{t("onboarding.detectLocation")}</span>
            </Button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="onboard-land-size">{t("onboarding.landSize")}</Label>
            <Input
              id="onboard-land-size"
              type="number"
              min={0}
              step="0.1"
              inputMode="decimal"
              value={value.landSize || ""}
              onChange={(e) =>
                update("landSize", parseFloat(e.target.value) || 0)
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="onboard-land-unit">{t("farms.landUnit")}</Label>
            <Select
              value={value.landUnit}
              onValueChange={(u) => update("landUnit", u as LandUnit)}
            >
              <SelectTrigger id="onboard-land-unit">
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
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onSkip}
          className="text-sm text-krishi-ink/50 underline-offset-4 hover:text-krishi-leaf hover:underline dark:text-krishi-dark-text/50"
        >
          {t("onboarding.skipFarm")}
        </button>
        <Button
          type="button"
          size="lg"
          className="min-h-[44px] w-full sm:w-auto sm:min-w-[200px]"
          disabled={!canProceed}
          onClick={onNext}
        >
          {t("onboarding.next")}
        </Button>
      </div>
    </div>
  );
}
