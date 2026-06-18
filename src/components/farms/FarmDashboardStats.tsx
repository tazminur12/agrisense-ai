"use client";

import {
  Wallet,
  Users,
  Wheat,
  Package,
  AlertTriangle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { FarmDashboardStats as Stats } from "@/components/farms/farm-dashboard-utils";
import { formatCurrency } from "@/components/farms/farm-utils";
import { formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

interface FarmDashboardStatsProps {
  stats: Stats;
  className?: string;
}

export function FarmDashboardStats({ stats, className }: FarmDashboardStatsProps) {
  const { lang, t } = useLanguage();

  const cards = [
    {
      label: t("farms.statMonthExpense"),
      value: formatCurrency(stats.monthExpense, lang),
      sub:
        lang === "bn"
          ? `মৌসুম: ${formatCurrency(stats.seasonExpense, lang)}`
          : `Season: ${formatCurrency(stats.seasonExpense, lang)}`,
      icon: Wallet,
      accent: "text-krishi-canopy dark:text-krishi-sprout",
      bg: "bg-krishi-canopy/10 dark:bg-krishi-leaf/15",
      alert: false,
    },
    {
      label: t("farms.statWorkers"),
      value: `${formatNumber(stats.presentToday, lang)}/${formatNumber(stats.activeWorkers, lang)}`,
      sub: t("farms.statWorkersSub"),
      icon: Users,
      accent: "text-krishi-leaf",
      bg: "bg-krishi-leaf/10 dark:bg-krishi-leaf/15",
      alert: false,
    },
    {
      label: t("farms.statHarvest"),
      value: formatNumber(stats.harvestCount, lang),
      sub: t("farms.harvestRecords"),
      icon: Wheat,
      accent: "text-krishi-soil",
      bg: "bg-krishi-sun/15 dark:bg-krishi-sun/10",
      alert: false,
    },
    {
      label: t("farms.statInventory"),
      value: formatNumber(stats.inventoryCount, lang),
      sub:
        stats.lowStockCount > 0
          ? lang === "bn"
            ? `${formatNumber(stats.lowStockCount, lang)}টি কম স্টক`
            : `${formatNumber(stats.lowStockCount, lang)} low stock`
          : t("farms.inStock"),
      icon: Package,
      accent: stats.lowStockCount > 0 ? "text-krishi-danger" : "text-krishi-leaf",
      bg:
        stats.lowStockCount > 0
          ? "bg-krishi-danger/10"
          : "bg-krishi-sprout/15 dark:bg-krishi-leaf/10",
      alert: stats.lowStockCount > 0,
    },
  ];

  return (
    <div
      className={cn(
        "grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
        className
      )}
    >
      {cards.map((card) => (
        <Card
          key={card.label}
          className={cn(
            "transition-transform hover:-translate-y-0.5 hover:shadow-sm",
            card.alert && "border-krishi-danger/30"
          )}
        >
          <CardContent className="flex items-start justify-between gap-3 p-4">
            <div className="min-w-0">
              <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                {card.label}
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-krishi-ink dark:text-krishi-dark-text">
                {card.value}
              </p>
              <p
                className={cn(
                  "mt-0.5 text-xs",
                  card.alert
                    ? "font-medium text-krishi-danger"
                    : "text-krishi-ink/50 dark:text-krishi-dark-text/50"
                )}
              >
                {card.alert && (
                  <AlertTriangle
                    className="mr-1 inline h-3 w-3 -translate-y-px"
                    aria-hidden
                  />
                )}
                {card.sub}
              </p>
            </div>
            <div
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                card.bg
              )}
            >
              <card.icon className={cn("h-5 w-5", card.accent)} aria-hidden />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
