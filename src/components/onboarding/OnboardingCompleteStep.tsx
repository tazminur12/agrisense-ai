"use client";

import { Button } from "@/components/ui/button";
import { LeafUnfurlAnimation } from "@/components/onboarding/LeafUnfurlAnimation";
import { useLanguage } from "@/hooks/useLanguage";

interface OnboardingCompleteStepProps {
  onGoToDashboard: () => void;
}

export function OnboardingCompleteStep({ onGoToDashboard }: OnboardingCompleteStepProps) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col items-center py-4 text-center">
      <LeafUnfurlAnimation className="mb-6" />
      <h2 className="text-xl font-semibold text-krishi-ink dark:text-krishi-dark-text sm:text-2xl">
        {t("onboarding.completeTitle")}
      </h2>
      <p className="mt-3 max-w-sm text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70 sm:text-base">
        {t("onboarding.completeSubtitle")}
      </p>
      <Button
        type="button"
        size="lg"
        className="mt-8 min-h-[48px] w-full text-base sm:min-w-[240px] sm:w-auto"
        onClick={onGoToDashboard}
      >
        {t("onboarding.goToDashboard")}
      </Button>
    </div>
  );
}
