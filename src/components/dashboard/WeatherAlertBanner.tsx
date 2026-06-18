"use client";

import { X, CloudRain, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import type { WeatherAlert } from "@/components/dashboard/dashboard-data";
import { cn } from "@/lib/utils";

interface WeatherAlertBannerProps {
  alert: WeatherAlert;
  onDismiss: () => void;
}

export function WeatherAlertBanner({ alert, onDismiss }: WeatherAlertBannerProps) {
  const { lang, t } = useLanguage();
  const message = lang === "bn" ? alert.messageBn : alert.messageEn;
  const isDanger = alert.severity === "danger";

  return (
    <div
      role="alert"
      className={cn(
        "flex items-start gap-3 rounded-xl border px-4 py-3",
        isDanger
          ? "border-krishi-danger/30 bg-krishi-danger/10 text-krishi-ink dark:text-krishi-dark-text"
          : "border-krishi-sun/40 bg-krishi-sun/15 text-krishi-ink dark:text-krishi-dark-text"
      )}
    >
      <div
        className={cn(
          "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
          isDanger ? "bg-krishi-danger/20" : "bg-krishi-sun/30"
        )}
      >
        {alert.type === "flood" ? (
          <AlertTriangle
            className={cn("h-5 w-5", isDanger ? "text-krishi-danger" : "text-krishi-soil")}
            aria-hidden
          />
        ) : (
          <CloudRain
            className={cn("h-5 w-5", isDanger ? "text-krishi-danger" : "text-krishi-soil")}
            aria-hidden
          />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">{t("dashboard.weatherAlert")}</p>
        <p className="mt-0.5 text-sm leading-relaxed opacity-90">{message}</p>
      </div>

      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onDismiss}
        className="h-9 w-9 shrink-0"
        aria-label={t("dashboard.dismissAlert")}
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
}
