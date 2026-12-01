"use client";

import Link from "next/link";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  comparisonRows,
  pricingCardPlans,
  type ComparisonCell,
} from "@/components/pricing/pricing-data";
import { currentSubscriptionPlan } from "@/components/settings/settings-data";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

function ComparisonCellContent({ cell }: { cell: ComparisonCell }) {
  const { t } = useLanguage();

  if (cell.type === "check") {
    return (
      <Check className="mx-auto h-5 w-5 text-krishi-leaf" aria-hidden />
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

const PLAN_NAME_KEYS: Record<
  "free" | "pro" | "enterprise",
  TranslationKey
> = {
  free: "pricingPage.freeName",
  pro: "pricingPage.proName",
  enterprise: "pricingPage.enterpriseName",
};

export function SubscriptionTab() {
  const { t } = useLanguage();
  const currentPlan = pricingCardPlans.find(
    (p) => p.id === currentSubscriptionPlan
  );

  return (
    <div className="space-y-6">
      <Card className="border-krishi-canopy/20 dark:border-krishi-leaf/20">
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle>{t("settings.currentPlan")}</CardTitle>
            <Badge className="bg-krishi-canopy text-white dark:bg-krishi-leaf">
              {t(PLAN_NAME_KEYS[currentSubscriptionPlan])}
            </Badge>
          </div>
          <CardDescription>{t("settings.subscriptionDesc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {currentPlan && (
            <ul className="space-y-2">
              {currentPlan.featureKeys.map((key) => (
                <li
                  key={key}
                  className="flex items-start gap-2 text-sm text-krishi-ink/80 dark:text-krishi-dark-text/80"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-krishi-leaf" />
                  {t(key)}
                </li>
              ))}
            </ul>
          )}
          <Button asChild className="min-h-[44px]">
            <Link href="/checkout?plan=pro&billing=monthly">
              {t("settings.upgradePlan")}
            </Link>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t("pricingPage.compareTitle")}</CardTitle>
        </CardHeader>
        <CardContent className="p-0 sm:p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse">
              <thead>
                <tr className="border-b border-krishi-mist dark:border-krishi-dark-border">
                  <th className="px-4 py-3 text-left text-sm font-semibold">
                    {t("pricingPage.compareFeature")}
                  </th>
                  {(["free", "pro", "enterprise"] as const).map((plan) => (
                    <th
                      key={plan}
                      className={cn(
                        "px-4 py-3 text-center text-sm font-semibold",
                        plan === currentSubscriptionPlan &&
                          "text-krishi-canopy dark:text-krishi-sprout"
                      )}
                    >
                      {t(PLAN_NAME_KEYS[plan])}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr
                    key={row.featureKey}
                    className={cn(
                      "border-b border-krishi-mist last:border-0 dark:border-krishi-dark-border",
                      i % 2 === 0 &&
                        "bg-krishi-mist/20 dark:bg-krishi-dark-surface/30"
                    )}
                  >
                    <td className="px-4 py-3 text-sm font-medium">
                      {t(row.featureKey)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <ComparisonCellContent cell={row.free} />
                    </td>
                    <td className="px-4 py-3 text-center">
                      <ComparisonCellContent cell={row.pro} />
                    </td>
                    <td className="px-4 py-3 text-center">
                      <ComparisonCellContent cell={row.enterprise} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
