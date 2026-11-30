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
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-krishi-leaf dark:text-krishi-sprout">
          {badge}
        </p>
      ) : null}
      <h2
        className={cn(
          "text-3xl font-bold leading-[1.15] tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-4xl lg:text-[2.75rem]",
          lang === "bn" ? "font-display-bn" : "font-display-en"
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-base leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65 sm:text-lg">
          {subtitle}
        </p>
      ) : null}
      <div
        aria-hidden
        className={cn(
          "mt-6 h-px w-16 bg-linear-to-r from-krishi-leaf via-krishi-sprout to-transparent",
          align === "center" && "mx-auto"
        )}
      />
    </div>
  );
}
