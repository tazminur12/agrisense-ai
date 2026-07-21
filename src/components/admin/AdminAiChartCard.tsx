"use client";

import { cn } from "@/lib/utils";

interface AdminAiChartCardProps {
  title: string;
  subtitle?: string;
  badge?: string;
  children: React.ReactNode;
  className?: string;
}

export function AdminAiChartCard({
  title,
  subtitle,
  badge,
  children,
  className,
}: AdminAiChartCardProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
        className
      )}
    >
      <div className="border-b border-krishi-mist/80 bg-linear-to-r from-krishi-canopy/5 via-krishi-rice/50 to-krishi-sprout/10 px-4 py-4 dark:border-krishi-dark-border dark:from-krishi-leaf/10 dark:via-krishi-dark-surface dark:to-krishi-sprout/5 sm:px-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            {badge ? (
              <span className="mb-2 inline-flex rounded-full border border-krishi-canopy/20 bg-krishi-canopy/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-krishi-canopy dark:border-krishi-sprout/25 dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
                {badge}
              </span>
            ) : null}
            <h2 className="text-base font-bold text-krishi-ink dark:text-krishi-dark-text">
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-1 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
                {subtitle}
              </p>
            ) : null}
          </div>
        </div>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}
