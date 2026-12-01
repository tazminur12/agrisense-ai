"use client";

import { useMemo, useState } from "react";
import { BellRing, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useMarketplace } from "@/context/MarketplaceContext";
import { usePriceAlerts } from "@/context/PriceAlertsContext";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";
import { formatPriceSimple } from "@/components/marketplace/marketplace-utils";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface PriceAlertsPanelProps {
  compact?: boolean;
}

export function PriceAlertsPanel({ compact = false }: PriceAlertsPanelProps) {
  const { lang, t } = useLanguage();
  const { marketPrices } = useMarketplace();
  const { alerts, addAlert, removeAlert, toggleAlert, checkAlertsNow } =
    usePriceAlerts();

  const defaultCropId = marketPrices[0]?.id ?? "";
  const [marketPriceId, setMarketPriceId] = useState(defaultCropId);
  const [direction, setDirection] = useState<"above" | "below">("above");
  const [threshold, setThreshold] = useState("50");

  const selectedPrice = useMemo(
    () => marketPrices.find((p) => p.id === marketPriceId) ?? marketPrices[0],
    [marketPriceId, marketPrices]
  );

  const handleCreate = () => {
    const value = Number(threshold);
    if (!selectedPrice) {
      toast.error(t("marketplace.priceAlertErrorCrop"));
      return;
    }
    if (!Number.isFinite(value) || value <= 0) {
      toast.error(t("marketplace.priceAlertErrorThreshold"));
      return;
    }
    addAlert({
      marketPriceId: selectedPrice.id,
      direction,
      threshold: value,
    });
    setThreshold(String(Math.max(1, Math.round(value))));
  };

  return (
    <section
      className={cn(
        "overflow-hidden rounded-2xl border border-krishi-mist/70 bg-white dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
        compact && "border-krishi-mist/50"
      )}
    >
      <div className="border-b border-krishi-mist/70 bg-krishi-sun/10 px-4 py-3 dark:border-krishi-dark-border dark:bg-krishi-sun/5 sm:px-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
              <BellRing className="h-4 w-4 text-krishi-sun" aria-hidden />
              {t("marketplace.priceAlertTitle")}
            </h2>
            <p className="mt-0.5 text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {t("marketplace.priceAlertSubtitle")}
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-10 min-h-10 shrink-0"
            onClick={() => {
              const count = checkAlertsNow();
              if (count === 0) {
                toast.message(t("marketplace.priceAlertNoneTriggered"));
              }
            }}
          >
            {t("marketplace.priceAlertCheckNow")}
          </Button>
        </div>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <div className="grid gap-3">
          <div className="space-y-1.5">
            <Label>{t("marketplace.priceAlertCrop")}</Label>
            <Select
              value={selectedPrice?.id ?? ""}
              onValueChange={setMarketPriceId}
            >
              <SelectTrigger className="h-11">
                <SelectValue placeholder={t("marketplace.priceAlertCrop")} />
              </SelectTrigger>
              <SelectContent>
                {marketPrices.map((price) => (
                  <SelectItem key={price.id} value={price.id}>
                    {lang === "bn" ? price.cropBn : price.cropEn} —{" "}
                    {formatPriceSimple(price.pricePerUnit, lang)}/
                    {lang === "bn" ? price.unitBn : price.unitEn}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>{t("marketplace.priceAlertDirection")}</Label>
              <Select
                value={direction}
                onValueChange={(v) => setDirection(v as "above" | "below")}
              >
                <SelectTrigger className="h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="above">
                    {t("marketplace.priceAlertAbove")}
                  </SelectItem>
                  <SelectItem value="below">
                    {t("marketplace.priceAlertBelow")}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="price-alert-threshold">
                {t("marketplace.priceAlertThreshold")}
              </Label>
              <div className="relative">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-krishi-ink/45">
                  ৳
                </span>
                <Input
                  id="price-alert-threshold"
                  type="number"
                  min={1}
                  step={1}
                  value={threshold}
                  onChange={(e) => setThreshold(e.target.value)}
                  className="h-11 pl-7"
                  placeholder="50"
                />
              </div>
            </div>
          </div>

          <p className="text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
            {t("marketplace.priceAlertExample")
              .replace(
                "{crop}",
                selectedPrice
                  ? lang === "bn"
                    ? selectedPrice.cropBn
                    : selectedPrice.cropEn
                  : t("marketplace.priceAlertCrop")
              )
              .replace("{threshold}", threshold || "X")}
          </p>

          <Button
            type="button"
            className="h-11 min-h-11 w-full"
            onClick={handleCreate}
          >
            <Plus className="h-4 w-4" />
            {t("marketplace.priceAlertCreate")}
          </Button>
        </div>

        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
            {t("marketplace.priceAlertListTitle")}
          </h3>
          {alerts.length === 0 ? (
            <p className="rounded-xl border border-dashed border-krishi-mist px-3 py-6 text-center text-sm text-krishi-ink/55 dark:border-krishi-dark-border dark:text-krishi-dark-text/55">
              {t("marketplace.priceAlertEmpty")}
            </p>
          ) : (
            <ul className="space-y-2">
              {alerts.map((alert) => {
                const live = marketPrices.find(
                  (p) => p.id === alert.marketPriceId
                );
                return (
                  <li
                    key={alert.id}
                    className="rounded-xl border border-krishi-mist/80 px-3 py-3 dark:border-krishi-dark-border"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                          {lang === "bn" ? alert.cropBn : alert.cropEn}
                        </p>
                        <p className="mt-0.5 text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                          {alert.direction === "above"
                            ? t("marketplace.priceAlertRuleAbove")
                            : t("marketplace.priceAlertRuleBelow")}{" "}
                          <span className="font-mono font-semibold text-krishi-canopy dark:text-krishi-sprout">
                            ৳{formatNumber(alert.threshold, lang)}
                          </span>
                          {live ? (
                            <>
                              {" "}
                              · {t("marketplace.priceAlertLive")}:{" "}
                              {formatPriceSimple(live.pricePerUnit, lang)}
                            </>
                          ) : null}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Switch
                          checked={alert.active}
                          onCheckedChange={(checked) =>
                            toggleAlert(alert.id, checked)
                          }
                          aria-label={t("marketplace.priceAlertToggle")}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-10 w-10"
                          onClick={() => removeAlert(alert.id)}
                          aria-label={t("marketplace.priceAlertRemove")}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
