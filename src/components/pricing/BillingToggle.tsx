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
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <div
        role="group"
        aria-label={t("pricingPage.billingToggleLabel")}
        className="relative inline-grid w-full max-w-sm grid-cols-2 rounded-full border border-krishi-mist/70 bg-white p-1 dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:w-auto sm:min-w-[280px]"
      >
        <span
          aria-hidden
          className={cn(
            "absolute inset-y-1 rounded-full bg-krishi-canopy shadow-sm transition-all duration-300 ease-out dark:bg-krishi-leaf",
            isYearly ? "left-[calc(50%+2px)] right-1" : "left-1 right-[calc(50%+2px)]"
          )}
        />
        <button
          type="button"
          onClick={() => onChange("monthly")}
          className={cn(
            "relative z-10 min-h-11 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors duration-300",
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
            "relative z-10 min-h-11 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors duration-300",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
            isYearly
              ? "text-white"
              : "text-krishi-ink/55 hover:text-krishi-ink dark:text-krishi-dark-text/55 dark:hover:text-krishi-dark-text"
          )}
        >
          {t("pricingPage.yearly")}
        </button>
      </div>
      {isYearly ? (
        <p className="text-sm font-medium text-krishi-leaf dark:text-krishi-sprout">
          {t("pricingPage.yearlySavings")}
        </p>
      ) : null}
    </div>
  );
}
