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
    <div className="sticky top-[7.75rem] z-30 hidden border-b border-krishi-mist/80 bg-krishi-rice/90 px-4 py-3 backdrop-blur-lg dark:border-krishi-dark-border dark:bg-krishi-dark-bg/90 lg:block sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto">
        <span className="mr-2 shrink-0 text-xs font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
          {t("featuresPage.jumpTo")}
        </span>
        {detailedFeatures.map(({ id, navLabelKey }) => (
          <a
            key={id}
            href={`#feature-${id}`}
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
              activeId === id
                ? "border-krishi-canopy bg-krishi-canopy text-white dark:border-krishi-leaf dark:bg-krishi-leaf dark:text-krishi-dark-bg"
                : "border-krishi-mist bg-white/70 text-krishi-ink/70 hover:border-krishi-leaf/40 hover:text-krishi-canopy dark:border-krishi-dark-border dark:bg-krishi-dark-surface/70 dark:text-krishi-dark-text/70 dark:hover:text-krishi-sprout"
            )}
          >
            {t(navLabelKey)}
          </a>
        ))}
      </div>
    </div>
  );
}
