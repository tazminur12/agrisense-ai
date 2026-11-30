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
      <Check
        className="mx-auto h-5 w-5 text-krishi-leaf dark:text-krishi-sprout"
        aria-hidden
      />
    );
  }

  if (cell.type === "cross") {
    return (
      <X
        className="mx-auto h-5 w-5 text-krishi-ink/20 dark:text-krishi-dark-text/20"
        aria-hidden
      />
    );
  }

  return (
    <span className="text-sm font-semibold text-krishi-ink/75 dark:text-krishi-dark-text/75">
      {t(cell.key)}
    </span>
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
    <section id="compare" className="relative scroll-mt-28 px-4 py-16 sm:px-6 sm:py-20">
      <div className="relative mx-auto max-w-7xl">
        <ScrollReveal className="mb-10 sm:mb-12">
          <LandingSectionHeader
            badge={t("pricingPage.compareBadge")}
            title={t("pricingPage.compareTitle")}
            subtitle={t("pricingPage.compareSubtitle")}
          />
        </ScrollReveal>

        <ScrollReveal className="lg:hidden">
          <div className="mb-5 flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {comparePlanOptions.map(({ id, nameKey, accent }) => (
              <button
                key={id}
                type="button"
                onClick={() => setMobilePlan(id)}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors",
                  "min-h-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
                  mobilePlan === id
                    ? accent
                      ? "bg-krishi-canopy text-white dark:bg-krishi-leaf"
                      : "bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
                    : "bg-krishi-mist/40 text-krishi-ink/65 dark:bg-krishi-dark-border dark:text-krishi-dark-text/65"
                )}
              >
                {t(nameKey)}
              </button>
            ))}
          </div>

          <div className="divide-y divide-krishi-mist/70 dark:divide-krishi-dark-border">
            {comparisonRows.map((row) => (
              <div
                key={row.featureKey}
                className="flex items-center justify-between gap-4 py-4"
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

        <ScrollReveal className="hidden lg:block">
          <div className="overflow-hidden rounded-2xl border border-krishi-mist/70 dark:border-krishi-dark-border">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse">
                <thead>
                  <tr className="border-b border-krishi-mist/70 bg-krishi-mist/20 dark:border-krishi-dark-border dark:bg-krishi-dark-surface/50">
                    <th className="px-5 py-4 text-left text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">
                      {t("pricingPage.compareFeature")}
                    </th>
                    {columns.map(({ key, accent }) => (
                      <th
                        key={key}
                        className={cn(
                          "min-w-[140px] px-5 py-4 text-center text-sm font-bold",
                          accent
                            ? "bg-krishi-canopy/5 text-krishi-canopy dark:bg-krishi-leaf/10 dark:text-krishi-sprout"
                            : "text-krishi-ink dark:text-krishi-dark-text"
                        )}
                      >
                        {t(key)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr
                      key={row.featureKey}
                      className={cn(
                        "border-b border-krishi-mist/50 last:border-0 dark:border-krishi-dark-border",
                        i % 2 === 0 && "bg-white dark:bg-krishi-dark-surface",
                        i % 2 === 1 && "bg-krishi-mist/10 dark:bg-krishi-dark-bg/40"
                      )}
                    >
                      <td className="px-5 py-4 text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
                        {t(row.featureKey)}
                      </td>
                      <td className="px-5 py-4 text-center">
                        <ComparisonCellContent cell={row.free} />
                      </td>
                      <td className="bg-krishi-canopy/[0.03] px-5 py-4 text-center dark:bg-krishi-leaf/5">
                        <ComparisonCellContent cell={row.pro} />
                      </td>
                      <td className="px-5 py-4 text-center">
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
