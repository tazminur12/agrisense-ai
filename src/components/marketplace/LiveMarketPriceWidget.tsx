"use client";

import { ArrowDown, ArrowUp, Minus, TrendingUp } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <TrendingUp className="h-4 w-4 text-krishi-leaf" aria-hidden />
          {t("marketplace.livePrices")}
        </CardTitle>
        <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
          {t("marketplace.lastUpdated")}: {updatedLabel}
        </p>
      </CardHeader>
      <CardContent className="p-0 pb-2">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("marketplace.colCrop")}</TableHead>
              <TableHead>{t("marketplace.colPrice")}</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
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
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{crop}</TableCell>
                  <TableCell className="font-mono text-sm">
                    {formatPriceSimple(item.pricePerUnit, lang)}
                    <span className="text-krishi-ink/50">/{unit}</span>
                  </TableCell>
                  <TableCell>
                    <span
                      className={cn(
                        "inline-flex items-center gap-0.5 text-xs font-mono",
                        item.trend === "up" && "text-krishi-danger",
                        item.trend === "down" && "text-krishi-leaf",
                        item.trend === "flat" && "text-krishi-ink/50"
                      )}
                    >
                      <TrendIcon className="h-3 w-3" aria-hidden />
                      {item.trend !== "flat" &&
                        `${formatNumber(item.changePercent, lang)}%`}
                    </span>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
