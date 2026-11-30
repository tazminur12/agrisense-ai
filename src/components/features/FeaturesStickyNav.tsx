"use client";

import { useEffect, useState } from "react";
import { detailedFeatures } from "@/components/features/features-data";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

export function FeaturesStickyNav() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState(detailedFeatures[0]?.id ?? "");

  useEffect(() => {
    const sections = detailedFeatures
      .map((f) => document.getElementById(`feature-${f.id}`))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id.replace("feature-", ""));
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="sticky top-[4.5rem] z-30 border-y border-krishi-mist/60 bg-krishi-rice/85 backdrop-blur-xl dark:border-krishi-dark-border dark:bg-krishi-dark-bg/85 sm:top-[5rem]">
      <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3 scrollbar-none sm:px-6">
        <span className="mr-1 hidden shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-krishi-ink/40 dark:text-krishi-dark-text/40 md:inline">
          {t("featuresPage.jumpTo")}
        </span>
        {detailedFeatures.map(({ id, navLabelKey }) => (
          <a
            key={id}
            href={`#feature-${id}`}
            className={cn(
              "shrink-0 rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
              activeId === id
                ? "bg-krishi-canopy text-white dark:bg-krishi-leaf dark:text-krishi-dark-bg"
                : "bg-transparent text-krishi-ink/60 hover:bg-krishi-mist/50 hover:text-krishi-canopy dark:text-krishi-dark-text/60 dark:hover:bg-krishi-dark-border/40 dark:hover:text-krishi-sprout"
            )}
          >
            {t(navLabelKey)}
          </a>
        ))}
      </div>
    </div>
  );
}
