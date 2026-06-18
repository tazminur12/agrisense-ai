"use client";

import { cn } from "@/lib/utils";
import {
  blogCategoryMeta,
  blogCategoryOrder,
  type BlogCategory,
} from "@/components/blog/blog-data";
import { useLanguage } from "@/hooks/useLanguage";

const ALL_CATEGORY = "all" as const;
export type BlogFilterCategory = typeof ALL_CATEGORY | BlogCategory;

interface BlogCategoryBarProps {
  activeCategory: BlogFilterCategory;
  onChange: (category: BlogFilterCategory) => void;
}

export function BlogCategoryBar({ activeCategory, onChange }: BlogCategoryBarProps) {
  const { t } = useLanguage();

  return (
    <div
      role="tablist"
      aria-label={t("blogPage.filterLabel")}
      className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <button
        type="button"
        role="tab"
        aria-selected={activeCategory === ALL_CATEGORY}
        onClick={() => onChange(ALL_CATEGORY)}
        className={cn(
          "inline-flex min-h-11 shrink-0 items-center rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
          activeCategory === ALL_CATEGORY
            ? "border-krishi-canopy bg-krishi-canopy text-white dark:border-krishi-leaf dark:bg-krishi-leaf dark:text-krishi-dark-bg"
            : "border-krishi-mist bg-white text-krishi-ink/70 hover:border-krishi-leaf/40 dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:text-krishi-dark-text/70"
        )}
      >
        {t("blogPage.filterAll")}
      </button>

      {blogCategoryOrder.map((category) => {
        const { labelKey, icon: Icon } = blogCategoryMeta[category];
        const isActive = activeCategory === category;

        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(category)}
            className={cn(
              "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
              isActive
                ? "border-krishi-canopy bg-krishi-canopy text-white dark:border-krishi-leaf dark:bg-krishi-leaf dark:text-krishi-dark-bg"
                : "border-krishi-mist bg-white text-krishi-ink/70 hover:border-krishi-leaf/40 dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:text-krishi-dark-text/70"
            )}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden />
            {t(labelKey)}
          </button>
        );
      })}
    </div>
  );
}
