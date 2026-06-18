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
    <section className="border-b border-krishi-mist bg-white dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="-mx-1 flex items-center gap-2 overflow-x-auto px-1 py-3 scrollbar-none snap-x snap-mandatory sm:py-3.5">
          <span className="mr-1 hidden shrink-0 text-xs font-semibold uppercase tracking-wider text-krishi-ink/45 sm:inline dark:text-krishi-dark-text/45">
            {t("marketplace.browseCategories")}
          </span>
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
                  "inline-flex shrink-0 snap-start items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-all",
                  "min-h-11 touch-manipulation active:scale-[0.98]",
                  isActive
                    ? "border-krishi-canopy bg-krishi-canopy text-white shadow-sm dark:border-krishi-leaf dark:bg-krishi-leaf"
                    : "border-krishi-mist bg-krishi-rice text-krishi-ink hover:border-krishi-leaf/40 dark:border-krishi-dark-border dark:bg-krishi-dark-bg dark:text-krishi-dark-text"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden />
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
