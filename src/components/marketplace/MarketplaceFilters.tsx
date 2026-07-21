"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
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
import { cn } from "@/lib/utils";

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
  onClear?: () => void;
  priceCeiling?: number;
  variant?: "default" | "sidebar" | "sheet";
}

export function MarketplaceFilters({
  filters,
  onChange,
  onClear,
  priceCeiling = 200,
  variant = "default",
}: MarketplaceFiltersProps) {
  const { lang, t } = useLanguage();

  const update = (partial: Partial<MarketplaceFiltersState>) =>
    onChange({ ...filters, ...partial });

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
        variant === "sheet" && "border-0 shadow-none"
      )}
    >
      {variant !== "sheet" && (
        <div className="border-b border-krishi-mist/80 bg-linear-to-r from-krishi-rice to-white px-5 py-4 dark:border-krishi-dark-border dark:from-krishi-dark-bg dark:to-krishi-dark-surface">
          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-2.5 text-base font-semibold text-krishi-canopy dark:text-krishi-dark-text">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
                <SlidersHorizontal className="h-4 w-4" />
              </span>
              {t("marketplace.filters")}
            </p>
            {onClear && (
              <Button
                variant="ghost"
                size="sm"
                className="h-9 min-h-9 gap-1 px-2 text-xs text-krishi-leaf dark:text-krishi-sprout"
                onClick={onClear}
              >
                <X className="h-3 w-3" />
                {t("marketplace.clearFilters")}
              </Button>
            )}
          </div>
        </div>
      )}

      <div className={cn("space-y-5", variant === "sheet" ? "p-0" : "p-5")}>
        {variant === "sheet" && (
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
              {t("marketplace.filters")}
            </p>
            {onClear && (
              <Button
                variant="ghost"
                size="sm"
                className="h-9 min-h-9 gap-1 px-2 text-xs text-krishi-leaf"
                onClick={onClear}
              >
                <X className="h-3 w-3" />
                {t("marketplace.clearFilters")}
              </Button>
            )}
          </div>
        )}

        <div className="relative hidden sm:block">
          <Search
            className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-leaf dark:text-krishi-sprout"
            aria-hidden
          />
          <Input
            value={filters.search}
            onChange={(e) => update({ search: e.target.value })}
            placeholder={t("marketplace.searchPlaceholder")}
            className="h-11 border-krishi-mist/80 bg-krishi-rice/50 pl-10 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50"
            aria-label={t("marketplace.searchPlaceholder")}
          />
        </div>

        <div className="space-y-4">
          <FilterField label={t("marketplace.cropType")} id="crop-type">
            <Select
              value={filters.cropType}
              onValueChange={(v) => update({ cropType: v })}
            >
              <SelectTrigger
                id="crop-type"
                className="h-11 min-h-11 border-krishi-mist dark:border-krishi-dark-border"
              >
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
          </FilterField>

          <FilterField label={t("marketplace.locationFilter")} id="location-filter">
            <Select
              value={filters.location}
              onValueChange={(v) => update({ location: v })}
            >
              <SelectTrigger
                id="location-filter"
                className="h-11 min-h-11 border-krishi-mist dark:border-krishi-dark-border"
              >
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
          </FilterField>

          <div className="space-y-3">
            <Label className="text-xs font-semibold uppercase tracking-[0.1em] text-krishi-ink/50 dark:text-krishi-dark-text/50">
              {t("marketplace.priceRange")}
            </Label>
            <div className="rounded-xl border border-krishi-leaf/20 bg-linear-to-r from-krishi-canopy/5 to-krishi-leaf/10 px-3 py-3 dark:border-krishi-leaf/15 dark:from-krishi-canopy/10 dark:to-krishi-leaf/5">
              <p className="text-center font-data text-sm font-bold text-krishi-canopy dark:text-krishi-sprout">
                ৳{formatNumber(filters.priceMin, lang)} — ৳
                {formatNumber(filters.priceMax, lang)}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-[11px] font-medium uppercase tracking-wide text-krishi-ink/45 dark:text-krishi-dark-text/45">
                {t("marketplace.priceMin")}
              </p>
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
                className="h-3 w-full cursor-pointer accent-krishi-leaf"
                aria-label={t("marketplace.priceMin")}
              />
            </div>
            <div className="space-y-2">
              <p className="text-[11px] font-medium uppercase tracking-wide text-krishi-ink/45 dark:text-krishi-dark-text/45">
                {t("marketplace.priceMax")}
              </p>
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
                className="h-3 w-full cursor-pointer accent-krishi-canopy"
                aria-label={t("marketplace.priceMax")}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterField({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-xs font-semibold uppercase tracking-[0.1em] text-krishi-ink/50 dark:text-krishi-dark-text/50">
        {label}
      </Label>
      {children}
    </div>
  );
}
