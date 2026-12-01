"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  defaultNotificationPrefs,
  type NotificationDelivery,
  type NotificationPreferences,
} from "@/components/settings/settings-data";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

const ALERT_TOGGLES: {
  key: keyof Pick<
    NotificationPreferences,
    "fertilizer" | "irrigation" | "harvest" | "weather" | "marketPrices"
  >;
  labelKey: TranslationKey;
}[] = [
  { key: "fertilizer", labelKey: "settings.prefFertilizer" },
  { key: "irrigation", labelKey: "settings.prefIrrigation" },
  { key: "harvest", labelKey: "settings.prefHarvest" },
  { key: "weather", labelKey: "settings.prefWeather" },
  { key: "marketPrices", labelKey: "settings.prefMarketPrices" },
];

const DELIVERY_OPTIONS: {
  value: NotificationDelivery;
  labelKey: TranslationKey;
}[] = [
  { value: "sms", labelKey: "settings.deliverySms" },
  { value: "inApp", labelKey: "settings.deliveryInApp" },
  { value: "both", labelKey: "settings.deliveryBoth" },
];

export function NotificationPrefsTab() {
  const { t } = useLanguage();
  const [prefs, setPrefs] = useState<NotificationPreferences>(
    defaultNotificationPrefs
  );

  const handleSave = () => {
    toast.success(t("settings.saveSuccess"));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("settings.notifPrefsTitle")}</CardTitle>
        <CardDescription>{t("settings.notifPrefsDesc")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-4">
          {ALERT_TOGGLES.map(({ key, labelKey }) => (
            <div
              key={key}
              className="flex min-h-[44px] items-center justify-between gap-4 rounded-xl border border-krishi-mist px-4 py-3 dark:border-krishi-dark-border"
            >
              <Label htmlFor={`pref-${key}`} className="cursor-pointer">
                {t(labelKey)}
              </Label>
              <Switch
                id={`pref-${key}`}
                checked={prefs[key]}
                onCheckedChange={(checked) =>
                  setPrefs((p) => ({ ...p, [key]: checked }))
                }
              />
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <Label>{t("settings.deliveryMethod")}</Label>
          <div className="flex flex-wrap gap-2">
            {DELIVERY_OPTIONS.map(({ value, labelKey }) => (
              <button
                key={value}
                type="button"
                onClick={() => setPrefs((p) => ({ ...p, delivery: value }))}
                className={cn(
                  "min-h-[44px] rounded-xl border px-4 py-2 text-sm font-medium transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:focus-visible:ring-offset-krishi-dark-bg",
                  prefs.delivery === value
                    ? "border-krishi-canopy bg-krishi-canopy/10 text-krishi-canopy dark:border-krishi-sprout dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
                    : "border-krishi-mist text-krishi-ink/70 hover:border-krishi-leaf dark:border-krishi-dark-border dark:text-krishi-dark-text/70"
                )}
              >
                {t(labelKey)}
              </button>
            ))}
          </div>
        </div>

        <Button onClick={handleSave} className="min-h-[44px]">
          {t("common.save")}
        </Button>
      </CardContent>
    </Card>
  );
}
