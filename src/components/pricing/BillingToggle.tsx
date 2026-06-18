"use client";

import { cn } from "@/lib/utils";
import type { BillingPeriod } from "@/components/pricing/pricing-data";
import { useLanguage } from "@/hooks/useLanguage";

interface BillingToggleProps {
  period: BillingPeriod;
  onChange: (period: BillingPeriod) => void;
}

export function BillingToggle({ period, onChange }: BillingToggleProps) {
  const { t } = useLanguage();
  const isYearly = period === "yearly";

  return (
    <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
      <div className="relative inline-grid grid-cols-2 rounded-full border border-krishi-mist bg-white p-1 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <span
          aria-hidden
          className={cn(
            "absolute inset-y-1 rounded-full bg-krishi-canopy transition-all duration-300 ease-out dark:bg-krishi-leaf",
            isYearly ? "left-[calc(50%+2px)] right-1" : "left-1 right-[calc(50%+2px)]"
          )}
        />
        <button
          type="button"
          onClick={() => onChange("monthly")}
          className={cn(
            "relative z-10 rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
            !isYearly
              ? "text-white"
              : "text-krishi-ink/60 hover:text-krishi-ink dark:text-krishi-dark-text/60 dark:hover:text-krishi-dark-text"
          )}
        >
          {t("pricingPage.monthly")}
        </button>
        <button
          type="button"
          onClick={() => onChange("yearly")}
          className={cn(
            "relative z-10 rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
            isYearly
              ? "text-white"
              : "text-krishi-ink/60 hover:text-krishi-ink dark:text-krishi-dark-text/60 dark:hover:text-krishi-dark-text"
          )}
        >
          {t("pricingPage.yearly")}
        </button>
      </div>

      <span
        className={cn(
          "rounded-full bg-krishi-sun/20 px-3 py-1 text-xs font-semibold text-krishi-soil transition-all duration-300 dark:text-krishi-sun",
          isYearly
            ? "scale-100 opacity-100"
            : "pointer-events-none scale-95 opacity-0"
        )}
      >
        {t("pricingPage.twoMonthsFree")}
      </span>
    </div>
  );
}
