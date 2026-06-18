"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/hooks/useLanguage";
import { LOCATION_OPTIONS } from "@/components/marketplace/marketplace-data";
import { CATEGORY_KEYS } from "@/components/marketplace/marketplace-utils";
import type { ProductCategory } from "@/components/marketplace/marketplace-data";
import { formatNumber } from "@/lib/format-date";

const CROP_TYPES: { value: string; category?: ProductCategory }[] = [
  { value: "all" },
  { value: "grains", category: "grains" },
  { value: "vegetables", category: "vegetables" },
  { value: "fruits", category: "fruits" },
  { value: "dairy", category: "dairy" },
];

export interface MarketplaceFiltersState {
  search: string;
  cropType: string;
  location: string;
  priceMin: number;
  priceMax: number;
}

interface MarketplaceFiltersProps {
  filters: MarketplaceFiltersState;
  onChange: (filters: MarketplaceFiltersState) => void;
  priceCeiling?: number;
}

export function MarketplaceFilters({
  filters,
  onChange,
  priceCeiling = 200,
}: MarketplaceFiltersProps) {
  const { lang, t } = useLanguage();

  const update = (partial: Partial<MarketplaceFiltersState>) =>
    onChange({ ...filters, ...partial });

  return (
    <div className="space-y-4 rounded-xl border border-krishi-mist bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <div className="relative">
        <Search
          className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40"
          aria-hidden
        />
        <Input
          value={filters.search}
          onChange={(e) => update({ search: e.target.value })}
          placeholder={t("marketplace.searchPlaceholder")}
          className="h-11 pl-10"
          aria-label={t("marketplace.searchPlaceholder")}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="crop-type">{t("marketplace.cropType")}</Label>
          <Select
            value={filters.cropType}
            onValueChange={(v) => update({ cropType: v })}
          >
            <SelectTrigger id="crop-type" className="h-11">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("marketplace.allCrops")}</SelectItem>
              {CROP_TYPES.filter((c) => c.category).map((c) => (
                <SelectItem key={c.value} value={c.value}>
                  {t(CATEGORY_KEYS[c.category!])}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="location-filter">{t("marketplace.locationFilter")}</Label>
          <Select
            value={filters.location}
            onValueChange={(v) => update({ location: v })}
          >
            <SelectTrigger id="location-filter" className="h-11">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {LOCATION_OPTIONS.map((loc) => (
                <SelectItem key={loc.value} value={loc.value}>
                  {lang === "bn" ? loc.bn : loc.en}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2 sm:col-span-2 lg:col-span-1">
          <Label>{t("marketplace.priceRange")}</Label>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-krishi-ink/60 dark:text-krishi-dark-text/60">
              <span>
                ৳{formatNumber(filters.priceMin, lang)} — ৳
                {formatNumber(filters.priceMax, lang)}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={priceCeiling}
              value={filters.priceMin}
              onChange={(e) =>
                update({
                  priceMin: Math.min(
                    Number(e.target.value),
                    filters.priceMax - 1
                  ),
                })
              }
              className="h-2 w-full cursor-pointer accent-krishi-leaf"
              aria-label={t("marketplace.priceMin")}
            />
            <input
              type="range"
              min={0}
              max={priceCeiling}
              value={filters.priceMax}
              onChange={(e) =>
                update({
                  priceMax: Math.max(
                    Number(e.target.value),
                    filters.priceMin + 1
                  ),
                })
              }
              className="h-2 w-full cursor-pointer accent-krishi-canopy"
              aria-label={t("marketplace.priceMax")}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
