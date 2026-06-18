"use client";

import { cn } from "@/lib/utils";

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
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {badge ? (
        <span className="mb-4 inline-flex items-center rounded-full border border-krishi-leaf/25 bg-krishi-leaf/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-krishi-leaf dark:border-krishi-sprout/25 dark:bg-krishi-sprout/10 dark:text-krishi-sprout">
          {badge}
        </span>
      ) : null}
      <h2 className="text-3xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-4xl">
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
