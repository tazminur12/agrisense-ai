"use client";

import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { useMarketplace } from "@/context/MarketplaceContext";
import { formatNumber } from "@/lib/format-date";
import { formatPriceSimple } from "@/components/marketplace/marketplace-utils";
import { cn } from "@/lib/utils";

export function MarketplaceMobilePriceStrip() {
  const { lang, t } = useLanguage();
  const { marketPrices } = useMarketplace();

  return (
    <section className="border-b border-krishi-mist/50 bg-transparent lg:hidden dark:border-krishi-dark-border">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-krishi-ink/45 dark:text-krishi-dark-text/45">
            {t("marketplace.livePricesMobile")}
          </p>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-krishi-leaf dark:text-krishi-sprout">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-krishi-sprout opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-krishi-sprout" />
            </span>
            {t("marketplace.liveIndicator")}
          </span>
        </div>
        <div className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-1 scrollbar-none snap-x snap-mandatory">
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
                className="min-w-[8.5rem] shrink-0 snap-start border-l-2 border-krishi-leaf/30 pl-3 dark:border-krishi-sprout/30"
              >
                <p className="truncate text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                  {crop}
                </p>
                <div className="mt-1 flex items-end justify-between gap-2">
                  <p className="font-data text-sm font-bold text-krishi-canopy dark:text-krishi-sprout">
                    {formatPriceSimple(item.pricePerUnit, lang)}
                    <span className="text-[10px] font-normal text-krishi-ink/40 dark:text-krishi-dark-text/40">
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
