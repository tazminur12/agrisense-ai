"use client";

import { MapPin } from "lucide-react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/hooks/useLanguage";
import type { FarmLocation } from "@/components/weather/weather-data";

interface LocationSelectorProps {
  locations: FarmLocation[];
  value: string;
  onChange: (farmId: string) => void;
  disabled?: boolean;
}

export function LocationSelector({
  locations,
  value,
  onChange,
  disabled,
}: LocationSelectorProps) {
  const { lang, t } = useLanguage();
  const selected = locations.find((l) => l.id === value);

  return (
    <div className="space-y-2">
      <Label htmlFor="weather-location" className="flex items-center gap-2">
        <MapPin className="h-4 w-4 text-krishi-leaf" aria-hidden />
        {t("weather.selectLocation")}
      </Label>
      <Select value={value} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger id="weather-location" className="max-w-md">
          <SelectValue placeholder={t("weather.selectLocation")} />
        </SelectTrigger>
        <SelectContent>
          {locations.map((location) => (
            <SelectItem key={location.id} value={location.id}>
              {lang === "bn" ? location.nameBn : location.nameEn}
              {" — "}
              {lang === "bn" ? location.districtBn : location.districtEn}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {selected && (
        <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
          {lang === "bn" ? selected.districtBn : selected.districtEn}
        </p>
      )}
    </div>
  );
}
