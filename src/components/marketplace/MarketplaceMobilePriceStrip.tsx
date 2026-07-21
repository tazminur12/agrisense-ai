"use client";

import { ArrowDown, ArrowUp, Minus, TrendingUp } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { useMarketplace } from "@/context/MarketplaceContext";
import { formatNumber } from "@/lib/format-date";
import { formatPriceSimple } from "@/components/marketplace/marketplace-utils";
import { cn } from "@/lib/utils";

export function MarketplaceMobilePriceStrip() {
  const { lang, t } = useLanguage();
  const { marketPrices } = useMarketplace();

  return (
    <section className="border-b border-krishi-mist/80 bg-linear-to-r from-krishi-canopy/5 via-white to-krishi-sun/5 lg:hidden dark:border-krishi-dark-border dark:from-krishi-dark-bg dark:via-krishi-dark-surface dark:to-krishi-dark-bg">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
        <div className="mb-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-krishi-leaf dark:text-krishi-sprout" />
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-krishi-canopy dark:text-krishi-sprout">
              {t("marketplace.livePricesMobile")}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-krishi-sprout/15 px-2 py-0.5 text-[10px] font-semibold text-krishi-leaf dark:text-krishi-sprout">
            <span className="h-1.5 w-1.5 rounded-full bg-krishi-sprout" />
            {t("marketplace.liveIndicator")}
          </span>
        </div>
        <div className="-mx-1 flex gap-2.5 overflow-x-auto px-1 pb-1 scrollbar-none snap-x snap-mandatory">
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
              <div
                key={item.id}
                className="min-w-[9.5rem] shrink-0 snap-start rounded-xl border border-krishi-mist/80 bg-white/90 px-3 py-2.5 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/90"
              >
                <p className="truncate text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                  {crop}
                </p>
                <div className="mt-1 flex items-end justify-between gap-2">
                  <p className="font-data text-sm font-bold text-krishi-canopy dark:text-krishi-sprout">
                    {formatPriceSimple(item.pricePerUnit, lang)}
                    <span className="text-[10px] font-normal text-krishi-ink/45 dark:text-krishi-dark-text/45">
                      /{unit}
                    </span>
                  </p>
                  <span
                    className={cn(
                      "inline-flex items-center gap-0.5 font-data text-[10px] font-semibold",
                      item.trend === "up" && "text-krishi-danger",
                      item.trend === "down" && "text-krishi-leaf",
                      item.trend === "flat" && "text-krishi-ink/40"
                    )}
                  >
                    <TrendIcon className="h-3 w-3" />
                    {item.trend !== "flat" &&
                      `${formatNumber(item.changePercent, lang)}%`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
