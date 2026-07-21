"use client";

import { cn } from "@/lib/utils";

interface AdminBillingChartCardProps {
  title: string;
  subtitle?: string;
  badge?: string;
  children: React.ReactNode;
  className?: string;
  alert?: boolean;
}

export function AdminBillingChartCard({
  title,
  subtitle,
  badge,
  children,
  className,
  alert,
}: AdminBillingChartCardProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border bg-white shadow-sm dark:bg-krishi-dark-surface",
        alert
          ? "border-krishi-danger/30 dark:border-krishi-danger/40"
          : "border-krishi-mist/80 dark:border-krishi-dark-border",
        className
      )}
    >
      <div
        className={cn(
          "border-b px-4 py-4 sm:px-5",
          alert
            ? "border-krishi-danger/20 bg-krishi-danger/5 dark:border-krishi-danger/30 dark:bg-krishi-danger/10"
            : "border-krishi-mist/80 bg-linear-to-r from-krishi-sun/8 via-krishi-rice/50 to-krishi-canopy/5 dark:border-krishi-dark-border dark:from-krishi-sun/10 dark:via-krishi-dark-surface dark:to-krishi-leaf/5"
        )}
      >
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            {badge ? (
              <span
                className={cn(
                  "mb-2 inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                  alert
                    ? "border-krishi-danger/30 bg-krishi-danger/10 text-krishi-danger"
                    : "border-krishi-canopy/20 bg-krishi-canopy/10 text-krishi-canopy dark:border-krishi-sprout/25 dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
                )}
              >
                {badge}
              </span>
            ) : null}
            <h2
              className={cn(
                "text-base font-bold",
                alert
                  ? "text-krishi-danger"
                  : "text-krishi-ink dark:text-krishi-dark-text"
              )}
            >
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
