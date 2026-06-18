"use client";

import { ArrowDown, ArrowUp, Minus, TrendingUp } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useLanguage } from "@/hooks/useLanguage";
import { useMarketplace } from "@/context/MarketplaceContext";
import { formatNumber } from "@/lib/format-date";
import { formatPriceSimple } from "@/components/marketplace/marketplace-utils";
import { cn } from "@/lib/utils";

export function LiveMarketPriceWidget() {
  const { lang, t } = useLanguage();
  const { marketPrices } = useMarketplace();

  const lastUpdated = marketPrices[0]?.updatedAt;
  const updatedLabel = lastUpdated
    ? new Date(lastUpdated).toLocaleString(lang === "bn" ? "bn-BD" : "en-US", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

  return (
    <Card className="overflow-hidden shadow-sm">
      <CardHeader className="border-b border-krishi-mist bg-krishi-mist/30 pb-3 dark:border-krishi-dark-border dark:bg-krishi-dark-border/30">
        <CardTitle className="flex items-center gap-2 text-base">
          <TrendingUp className="h-4 w-4 text-krishi-leaf" aria-hidden />
          {t("marketplace.livePrices")}
        </CardTitle>
        <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
          {t("marketplace.lastUpdated")}: {updatedLabel}
        </p>
      </CardHeader>
      <CardContent className="p-0">
        <ul className="divide-y divide-krishi-mist dark:divide-krishi-dark-border">
          {marketPrices.map((item) => {
            const crop = lang === "bn" ? item.cropBn : item.cropEn;
            const unit = lang === "bn" ? item.unitBn : item.unitEn;
            const TrendIcon =
              item.trend === "up"
                ? ArrowUp
                : item.trend === "down"
                  ? ArrowDown
                  : Minus;

            return (
              <li
                key={item.id}
                className="flex items-center justify-between gap-2 px-4 py-3 transition-colors hover:bg-krishi-mist/20 dark:hover:bg-krishi-dark-border/20"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
                    {crop}
                  </p>
                  <p className="font-mono text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                    /{unit}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-sm font-semibold text-krishi-canopy dark:text-krishi-sprout">
                    {formatPriceSimple(item.pricePerUnit, lang)}
                  </p>
                  <span
                    className={cn(
                      "inline-flex items-center gap-0.5 font-mono text-[10px]",
                      item.trend === "up" && "text-krishi-danger",
                      item.trend === "down" && "text-krishi-leaf",
                      item.trend === "flat" && "text-krishi-ink/40"
                    )}
                  >
                    <TrendIcon className="h-3 w-3" aria-hidden />
                    {item.trend !== "flat" &&
                      `${formatNumber(item.changePercent, lang)}%`}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
