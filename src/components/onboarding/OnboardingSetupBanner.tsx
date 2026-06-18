"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getOnboardingStatus } from "@/lib/onboarding";
import { useLanguage } from "@/hooks/useLanguage";

export function OnboardingSetupBanner() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(getOnboardingStatus() === "skipped");
  }, []);

  if (!visible) return null;

  return (
    <div className="flex items-start gap-3 rounded-xl border border-krishi-sun/40 bg-krishi-sun/10 p-4 dark:border-krishi-sun/30 dark:bg-krishi-sun/5">
      <Sprout className="mt-0.5 h-5 w-5 shrink-0 text-krishi-soil dark:text-krishi-sun" aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
          {t("onboarding.setupNudgeTitle")}
        </p>
        <p className="mt-1 text-xs text-krishi-ink/70 dark:text-krishi-dark-text/70">
          {t("onboarding.setupNudgeDesc")}
        </p>
        <Button asChild size="sm" variant="outline" className="mt-3">
          <Link href="/onboarding">{t("onboarding.completeSetup")}</Link>
        </Button>
      </div>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="h-8 w-8 shrink-0"
        onClick={() => setVisible(false)}
        aria-label={t("common.cancel")}
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
}
