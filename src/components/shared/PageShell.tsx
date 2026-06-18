"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

interface PageShellProps {
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
}

export function PageShell({ titleKey, descriptionKey }: PageShellProps) {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
          {t(titleKey)}
        </h1>
        <p className="mt-2 text-krishi-ink/70 dark:text-krishi-dark-text/70">
          {t(descriptionKey)}
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t("common.comingSoon")}</CardTitle>
          <CardDescription>{t(descriptionKey)}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-32 items-center justify-center rounded-xl border border-dashed border-krishi-mist dark:border-krishi-dark-border">
            <p className="text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
              {t("common.comingSoon")}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
