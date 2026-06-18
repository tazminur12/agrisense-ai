"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

type ThemeOption = "light" | "dark" | "system";

const THEME_OPTIONS: { value: ThemeOption; labelKey: TranslationKey }[] = [
  { value: "light", labelKey: "settings.themeLight" },
  { value: "dark", labelKey: "settings.themeDark" },
  { value: "system", labelKey: "settings.themeSystem" },
];

export function LanguageThemeTab() {
  const { t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const currentTheme = (theme ?? "light") as ThemeOption;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("settings.langThemeTitle")}</CardTitle>
        <CardDescription>{t("settings.langThemeDesc")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-3">
          <Label>{t("settings.languageLabel")}</Label>
          <div className="flex items-center gap-3">
            <LanguageToggle />
            <p className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {t("settings.languageSyncHint")}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <Label>{t("settings.themeLabel")}</Label>
          <div className="flex flex-wrap gap-2">
            {THEME_OPTIONS.map(({ value, labelKey }) => (
              <button
                key={value}
                type="button"
                disabled={!mounted}
                onClick={() => setTheme(value)}
                className={cn(
                  "min-h-[44px] rounded-xl border px-4 py-2 text-sm font-medium transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:focus-visible:ring-offset-krishi-dark-bg",
                  "disabled:opacity-50",
                  currentTheme === value
                    ? "border-krishi-canopy bg-krishi-canopy/10 text-krishi-canopy dark:border-krishi-sprout dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
                    : "border-krishi-mist text-krishi-ink/70 hover:border-krishi-leaf dark:border-krishi-dark-border dark:text-krishi-dark-text/70"
                )}
              >
                {t(labelKey)}
              </button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
