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
    <div className="overflow-hidden rounded-2xl border border-krishi-mist/70 bg-white/95 shadow-[0_16px_40px_-28px_rgba(27,77,62,0.35)] backdrop-blur-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface/95">
      <div
        role="tablist"
        aria-label={t("blogPage.filterLabel")}
        className="flex gap-1.5 overflow-x-auto p-2 scrollbar-none sm:p-2.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === ALL_CATEGORY}
          onClick={() => onChange(ALL_CATEGORY)}
          className={cn(
            "inline-flex min-h-11 shrink-0 items-center rounded-full px-4 py-2.5 text-sm font-semibold transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
            activeCategory === ALL_CATEGORY
              ? "bg-krishi-canopy text-white dark:bg-krishi-leaf"
              : "text-krishi-ink/65 hover:bg-krishi-mist/50 dark:text-krishi-dark-text/65 dark:hover:bg-krishi-dark-border/50"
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
                "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
                isActive
                  ? "bg-krishi-canopy text-white dark:bg-krishi-leaf"
                  : "text-krishi-ink/65 hover:bg-krishi-mist/50 dark:text-krishi-dark-text/65 dark:hover:bg-krishi-dark-border/50"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden />
              {t(labelKey)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
