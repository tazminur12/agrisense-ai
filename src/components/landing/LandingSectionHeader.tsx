"use client";

import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

interface LandingSectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}

export function LandingSectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
  className,
}: LandingSectionHeaderProps) {
  const { lang } = useLanguage();

  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {badge ? (
        <span className="mb-4 inline-flex items-center rounded-full border border-krishi-leaf/25 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-krishi-leaf shadow-sm backdrop-blur-sm dark:border-krishi-sprout/25 dark:bg-krishi-dark-surface/80 dark:text-krishi-sprout">
          {badge}
        </span>
      ) : null}
      <h2
        className={cn(
          "text-3xl font-bold leading-tight tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-4xl",
          lang === "bn" ? "font-display-bn" : "font-display-en"
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-lg leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
