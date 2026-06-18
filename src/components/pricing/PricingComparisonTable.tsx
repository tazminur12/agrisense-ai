"use client";

import { Check, X } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import {
  comparisonRows,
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
        className="mx-auto h-5 w-5 text-krishi-leaf"
        aria-hidden
      />
    );
  }

  if (cell.type === "cross") {
    return (
      <X
        className="mx-auto h-5 w-5 text-krishi-ink/25 dark:text-krishi-dark-text/25"
        aria-hidden
      />
    );
  }

  return (
    <span className="text-sm font-medium text-krishi-ink/80 dark:text-krishi-dark-text/80">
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
        "sticky top-0 z-10 bg-krishi-rice px-4 py-3 text-left text-sm font-semibold dark:bg-krishi-dark-bg",
        className
      )}
    >
      {children}
    </th>
  );
}

export function PricingComparisonTable() {
  const { t } = useLanguage();

  const columns: { key: TranslationKey; label: "free" | "pro" | "enterprise"; accent?: boolean }[] = [
    { key: "pricingPage.compareFree", label: "free" },
    { key: "pricingPage.comparePro", label: "pro", accent: true },
    { key: "pricingPage.compareEnterprise", label: "enterprise" },
  ];

  return (
    <ScrollReveal>
      <div className="mt-20">
        <h2 className="mb-8 text-center text-2xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-3xl">
          {t("pricingPage.compareTitle")}
        </h2>

        <div className="overflow-x-auto rounded-xl border border-krishi-mist dark:border-krishi-dark-border">
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr className="border-b border-krishi-mist dark:border-krishi-dark-border">
                <HeaderCell className="min-w-[180px]">
                  {t("pricingPage.compareFeature")}
                </HeaderCell>
                {columns.map(({ key, accent }) => (
                  <HeaderCell
                    key={key}
                    className={cn(
                      "min-w-[120px] text-center",
                      accent && "text-krishi-canopy dark:text-krishi-sprout"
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
                    i % 2 === 0 && "bg-krishi-mist/20 dark:bg-krishi-dark-surface/30"
                  )}
                >
                  <td className="px-4 py-3.5 text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
                    {t(row.featureKey)}
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <ComparisonCellContent cell={row.free} />
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <ComparisonCellContent cell={row.pro} />
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <ComparisonCellContent cell={row.enterprise} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ScrollReveal>
  );
}
