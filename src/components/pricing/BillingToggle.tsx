"use client";

import { cn } from "@/lib/utils";
import type { BillingPeriod } from "@/components/pricing/pricing-data";
import { useLanguage } from "@/hooks/useLanguage";

interface BillingToggleProps {
  period: BillingPeriod;
  onChange: (period: BillingPeriod) => void;
  className?: string;
}

export function BillingToggle({ period, onChange, className }: BillingToggleProps) {
  const { t } = useLanguage();
  const isYearly = period === "yearly";

  return (
    <div
      className={cn(
        "inline-flex flex-col items-center gap-3 rounded-2xl border border-krishi-mist/80 bg-white/80 p-2 shadow-sm backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/80 sm:flex-row sm:gap-4 sm:p-2.5",
        className
      )}
    >
      <div
        role="group"
        aria-label={t("pricingPage.billingToggleLabel")}
        className="relative inline-grid w-full grid-cols-2 rounded-xl bg-krishi-mist/50 p-1 dark:bg-krishi-dark-border/50 sm:w-auto sm:min-w-[280px]"
      >
        <span
          aria-hidden
          className={cn(
            "absolute inset-y-1 rounded-lg bg-krishi-canopy shadow-md transition-all duration-300 ease-out dark:bg-krishi-leaf",
            isYearly ? "left-[calc(50%+2px)] right-1" : "left-1 right-[calc(50%+2px)]"
          )}
        />
        <button
          type="button"
          onClick={() => onChange("monthly")}
          className={cn(
            "relative z-10 min-h-11 rounded-lg px-6 py-2.5 text-sm font-semibold transition-colors duration-300",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
            !isYearly
              ? "text-white"
              : "text-krishi-ink/55 hover:text-krishi-ink dark:text-krishi-dark-text/55 dark:hover:text-krishi-dark-text"
          )}
        >
          {t("pricingPage.monthly")}
        </button>
        <button
          type="button"
          onClick={() => onChange("yearly")}
          className={cn(
            "relative z-10 min-h-11 rounded-lg px-6 py-2.5 text-sm font-semibold transition-colors duration-300",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
            isYearly
              ? "text-white"
              : "text-krishi-ink/55 hover:text-krishi-ink dark:text-krishi-dark-text/55 dark:hover:text-krishi-dark-text"
          )}
        >
          {t("pricingPage.yearly")}
        </button>
      </div>
    </div>
  );
}
