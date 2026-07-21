"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import {
  comparePlanOptions,
  comparisonRows,
  type ComparePlanId,
  type ComparisonCell,
} from "@/components/pricing/pricing-data";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

function ComparisonCellContent({ cell }: { cell: ComparisonCell }) {
  const { t } = useLanguage();

  if (cell.type === "check") {
    return (
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-krishi-sprout/15">
        <Check className="h-4 w-4 text-krishi-leaf dark:text-krishi-sprout" aria-hidden />
      </span>
    );
  }

  if (cell.type === "cross") {
    return (
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-krishi-mist/50 dark:bg-krishi-dark-border/50">
        <X
          className="h-4 w-4 text-krishi-ink/25 dark:text-krishi-dark-text/25"
          aria-hidden
        />
      </span>
    );
  }

  return (
    <span className="text-sm font-semibold text-krishi-ink/80 dark:text-krishi-dark-text/80">
      {t(cell.key)}
    </span>
  );
}

function HeaderCell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <th
      className={cn(
        "sticky top-0 z-10 bg-krishi-rice px-4 py-4 text-left text-sm font-bold dark:bg-krishi-dark-bg",
        className
      )}
    >
      {children}
    </th>
  );
}

export function PricingComparisonTable() {
  const { t } = useLanguage();
  const [mobilePlan, setMobilePlan] = useState<ComparePlanId>("pro");

  const columns: {
    key: TranslationKey;
    label: ComparePlanId;
    accent?: boolean;
  }[] = [
    { key: "pricingPage.compareFree", label: "free" },
    { key: "pricingPage.comparePro", label: "pro", accent: true },
    { key: "pricingPage.compareEnterprise", label: "enterprise" },
  ];

  return (
    <section id="compare" className="relative scroll-mt-28 px-4 py-16 sm:px-6 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-krishi-mist/30 via-transparent to-krishi-mist/20 dark:from-krishi-dark-surface/30 dark:to-krishi-dark-surface/10"
      />
      <div className="relative mx-auto max-w-7xl">
        <ScrollReveal className="mb-10">
          <LandingSectionHeader
            badge={t("pricingPage.compareBadge")}
            title={t("pricingPage.compareTitle")}
            subtitle={t("pricingPage.compareSubtitle")}
          />
        </ScrollReveal>

        {/* Mobile plan switcher + feature list */}
        <ScrollReveal className="lg:hidden">
          <div className="mb-5 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {comparePlanOptions.map(({ id, nameKey, accent }) => (
              <button
                key={id}
                type="button"
                onClick={() => setMobilePlan(id)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
                  mobilePlan === id
                    ? accent
                      ? "border-krishi-canopy bg-krishi-canopy text-white dark:border-krishi-leaf dark:bg-krishi-leaf dark:text-krishi-dark-bg"
                      : "border-krishi-canopy bg-krishi-canopy/10 text-krishi-canopy dark:border-krishi-leaf dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
                    : "border-krishi-mist bg-white text-krishi-ink/70 dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:text-krishi-dark-text/70"
                )}
              >
                {t(nameKey)}
              </button>
            ))}
          </div>

          <div className="overflow-hidden rounded-2xl border border-krishi-mist dark:border-krishi-dark-border">
            {comparisonRows.map((row, i) => (
              <div
                key={row.featureKey}
                className={cn(
                  "flex items-center justify-between gap-4 border-b border-krishi-mist px-4 py-4 last:border-0 dark:border-krishi-dark-border",
                  i % 2 === 0 && "bg-krishi-mist/15 dark:bg-krishi-dark-surface/30"
                )}
              >
                <span className="min-w-0 flex-1 text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
                  {t(row.featureKey)}
                </span>
                <div className="shrink-0">
                  <ComparisonCellContent cell={row[mobilePlan]} />
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Desktop table */}
        <ScrollReveal className="hidden lg:block">
          <div className="overflow-hidden rounded-2xl border border-krishi-mist bg-white shadow-lg dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
            <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse">
              <thead>
                <tr className="border-b border-krishi-mist bg-krishi-rice/60 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/60">
                  <HeaderCell className="min-w-[220px]">
                    {t("pricingPage.compareFeature")}
                  </HeaderCell>
                  {columns.map(({ key, accent }) => (
                    <HeaderCell
                      key={key}
                      className={cn(
                        "min-w-[140px] text-center",
                        accent &&
                          "bg-krishi-canopy/5 text-krishi-canopy dark:bg-krishi-leaf/10 dark:text-krishi-sprout"
                      )}
                    >
                      {t(key)}
                    </HeaderCell>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr
                    key={row.featureKey}
                    className={cn(
                      "border-b border-krishi-mist last:border-0 dark:border-krishi-dark-border",
                      i % 2 === 0 && "bg-krishi-mist/15 dark:bg-krishi-dark-surface/30"
                    )}
                  >
                    <td className="px-4 py-4 text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
                      {t(row.featureKey)}
                    </td>
                    <td className="px-4 py-4 text-center">
                      <ComparisonCellContent cell={row.free} />
                    </td>
                    <td className="bg-krishi-canopy/[0.03] px-4 py-4 text-center dark:bg-krishi-leaf/5">
                      <ComparisonCellContent cell={row.pro} />
                    </td>
                    <td className="px-4 py-4 text-center">
                      <ComparisonCellContent cell={row.enterprise} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
