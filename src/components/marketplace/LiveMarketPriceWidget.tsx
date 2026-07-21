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

interface LiveMarketPriceWidgetProps {
  compact?: boolean;
}

export function LiveMarketPriceWidget({ compact }: LiveMarketPriceWidgetProps) {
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
    <Card
      className={cn(
        "overflow-hidden rounded-2xl border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
        compact && "border-0 shadow-none"
      )}
    >
      <CardHeader
        className={cn(
          "border-b border-krishi-canopy/15 bg-linear-to-r from-krishi-canopy to-krishi-leaf px-5 py-4 text-white",
          compact && "rounded-t-2xl"
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <TrendingUp className="h-4 w-4 text-krishi-sun" aria-hidden />
            {t("marketplace.livePrices")}
          </CardTitle>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-krishi-sprout opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-krishi-sprout" />
            </span>
            {t("marketplace.liveIndicator")}
          </span>
        </div>
        <p className="text-xs text-white/75">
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
                className="flex items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-krishi-mist/25 dark:hover:bg-krishi-dark-bg/50"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                    {crop}
                  </p>
                  <p className="font-data text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                    /{unit}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-data text-sm font-bold text-krishi-canopy dark:text-krishi-sprout">
                    {formatPriceSimple(item.pricePerUnit, lang)}
                  </p>
                  <span
                    className={cn(
                      "inline-flex items-center gap-0.5 font-data text-[10px] font-semibold",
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
