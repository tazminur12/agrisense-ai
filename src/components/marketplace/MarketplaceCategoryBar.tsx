"use client";

import {
  Apple,
  LayoutGrid,
  Milk,
  Sprout,
  Wheat,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { CATEGORY_KEYS } from "@/components/marketplace/marketplace-utils";
import type { ProductCategory } from "@/components/marketplace/marketplace-data";
import { cn } from "@/lib/utils";

const CATEGORIES: {
  value: string;
  category?: ProductCategory;
  icon: LucideIcon;
}[] = [
  { value: "all", icon: LayoutGrid },
  { value: "vegetables", category: "vegetables", icon: Sprout },
  { value: "fruits", category: "fruits", icon: Apple },
  { value: "grains", category: "grains", icon: Wheat },
  { value: "dairy", category: "dairy", icon: Milk },
];

interface MarketplaceCategoryBarProps {
  activeCategory: string;
  onCategoryChange: (value: string) => void;
}

export function MarketplaceCategoryBar({
  activeCategory,
  onCategoryChange,
}: MarketplaceCategoryBarProps) {
  const { t } = useLanguage();

  return (
    <section className="relative z-20 -mt-5 px-4 sm:-mt-6 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-2xl border border-krishi-mist/70 bg-white/95 shadow-[0_18px_48px_-28px_rgba(27,77,62,0.4)] backdrop-blur-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface/95">
          <div className="flex items-center gap-3 px-3 py-3 sm:px-4 sm:py-3.5">
            <span className="hidden shrink-0 text-[11px] font-semibold uppercase tracking-[0.16em] text-krishi-ink/40 sm:inline dark:text-krishi-dark-text/40">
              {t("marketplace.browseCategories")}
            </span>
            <div className="flex flex-1 items-center gap-2 overflow-x-auto scrollbar-none snap-x snap-mandatory">
              {CATEGORIES.map(({ value, category, icon: Icon }) => {
                const isActive = activeCategory === value;
                const label =
                  value === "all"
                    ? t("marketplace.allCrops")
                    : t(CATEGORY_KEYS[category!]);

                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => onCategoryChange(value)}
                    className={cn(
                      "inline-flex shrink-0 snap-start items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all",
                      "min-h-11 touch-manipulation active:scale-[0.98]",
                      isActive
                        ? "bg-krishi-canopy text-white shadow-sm dark:bg-krishi-leaf"
                        : "bg-transparent text-krishi-ink/70 hover:bg-krishi-mist/50 dark:text-krishi-dark-text/70 dark:hover:bg-krishi-dark-border/50"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
