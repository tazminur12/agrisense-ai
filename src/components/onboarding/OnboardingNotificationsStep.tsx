"use client";

import { CloudSun, Droplets, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import type { OnboardingNotificationPrefs } from "@/lib/onboarding";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

const prefItems: {
  key: keyof OnboardingNotificationPrefs;
  icon: React.ComponentType<{ className?: string }>;
  titleKey: "onboarding.prefFertilizer" | "onboarding.prefWeather" | "onboarding.prefMarket";
  descKey: "onboarding.prefFertilizerDesc" | "onboarding.prefWeatherDesc" | "onboarding.prefMarketDesc";
}[] = [
  {
    key: "fertilizerIrrigation",
    icon: Droplets,
    titleKey: "onboarding.prefFertilizer",
    descKey: "onboarding.prefFertilizerDesc",
  },
  {
    key: "weatherAlerts",
    icon: CloudSun,
    titleKey: "onboarding.prefWeather",
    descKey: "onboarding.prefWeatherDesc",
  },
  {
    key: "marketPrices",
    icon: TrendingUp,
    titleKey: "onboarding.prefMarket",
    descKey: "onboarding.prefMarketDesc",
  },
];

interface OnboardingNotificationsStepProps {
  value: OnboardingNotificationPrefs;
  onChange: (value: OnboardingNotificationPrefs) => void;
  onFinish: () => void;
  isSaving?: boolean;
}

export function OnboardingNotificationsStep({
  value,
  onChange,
  onFinish,
  isSaving,
}: OnboardingNotificationsStepProps) {
  const { t } = useLanguage();

  const toggle = (key: keyof OnboardingNotificationPrefs) => {
    onChange({ ...value, [key]: !value[key] });
  };

  return (
    <div className="space-y-6">
      <div className="text-center sm:text-left">
        <h2 className="text-xl font-semibold text-krishi-ink dark:text-krishi-dark-text">
          {t("onboarding.notificationsTitle")}
        </h2>
        <p className="mt-2 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
          {t("onboarding.notificationsSubtitle")}
        </p>
      </div>

      <ul className="space-y-3">
        {prefItems.map(({ key, icon: Icon, titleKey, descKey }) => (
          <li
            key={key}
            className={cn(
              "flex items-center justify-between gap-4 rounded-xl border border-krishi-mist p-4",
              "dark:border-krishi-dark-border"
            )}
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-krishi-canopy/10 dark:bg-krishi-leaf/15">
                <Icon className="h-5 w-5 text-krishi-canopy dark:text-krishi-sprout" aria-hidden />
              </div>
              <div>
                <p className="font-medium text-krishi-ink dark:text-krishi-dark-text">
                  {t(titleKey)}
                </p>
                <p className="mt-0.5 text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                  {t(descKey)}
                </p>
              </div>
            </div>
            <Switch
              checked={value[key]}
              onCheckedChange={() => toggle(key)}
              aria-label={t(titleKey)}
            />
          </li>
        ))}
      </ul>

      <Button
        type="button"
        size="lg"
        className="min-h-[48px] w-full text-base sm:min-w-[240px] sm:w-auto"
        onClick={onFinish}
        disabled={isSaving}
      >
        {isSaving ? t("common.loading") : t("onboarding.finish")}
      </Button>
    </div>
  );
}
