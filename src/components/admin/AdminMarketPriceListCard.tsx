"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Minus, Wheat } from "lucide-react";
import type { AdminMarketPrice } from "@/components/admin/admin-data";
import {
  PRICE_TREND_LABEL,
  formatPriceDisplay,
} from "@/components/admin/admin-market-ui";
import { Badge } from "@/components/ui/badge";
import { formatNumber } from "@/lib/format-date";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";

export function AdminMarketPriceListCard({ price }: { price: AdminMarketPrice }) {
  const { lang, t } = useLanguage();
  const crop = lang === "bn" ? price.cropBn : price.cropEn;
  const market = lang === "bn" ? price.marketBn : price.marketEn;
  const TrendIcon =
    price.trend === "up" ? ArrowUpRight : price.trend === "down" ? ArrowDownRight : Minus;

  return (
    <Link
      href={`/admin/market-prices/${price.id}`}
      className="group block overflow-hidden rounded-2xl border border-krishi-mist bg-white shadow-sm transition-all hover:border-krishi-leaf/40 hover:shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
    >
      <div className="border-b border-krishi-mist/80 bg-linear-to-r from-krishi-canopy/5 to-krishi-sun/10 px-4 py-3 dark:border-krishi-dark-border">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
              <Wheat className="h-4 w-4" />
            </div>
            <p className="font-semibold group-hover:text-krishi-canopy dark:group-hover:text-krishi-sprout">
              {crop}
            </p>
          </div>
          <Badge
            variant={
              price.trend === "up" ? "success" : price.trend === "down" ? "danger" : "secondary"
            }
            className="gap-1"
          >
            <TrendIcon className="h-3 w-3" />
            {formatNumber(Math.abs(price.changePct), lang)}%
          </Badge>
        </div>
      </div>
      <div className="p-4">
        <p className="font-mono text-2xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
          {formatPriceDisplay(price.price, price.unit, lang)}
        </p>
        <p className="mt-1 text-xs text-krishi-ink/50">{market}</p>
        <div className="mt-3 flex justify-between text-xs text-krishi-ink/45">
          <span>{t(PRICE_TREND_LABEL[price.trend])}</span>
          <span>{formatRelativeTime(price.updatedAt, lang)}</span>
        </div>
      </div>
    </Link>
  );
}
