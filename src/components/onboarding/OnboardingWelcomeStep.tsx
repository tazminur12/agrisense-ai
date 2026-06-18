"use client";

import { Button } from "@/components/ui/button";
import { FarmerPhoneIllustration } from "@/components/illustrations/FarmerPhoneIllustration";
import { useLanguage } from "@/hooks/useLanguage";

interface OnboardingWelcomeStepProps {
  userName: string;
  onContinue: () => void;
}

export function OnboardingWelcomeStep({
  userName,
  onContinue,
}: OnboardingWelcomeStepProps) {
  const { lang, t } = useLanguage();
  const displayName = userName.trim() || t("onboarding.defaultName");
  const title =
    lang === "bn"
      ? `স্বাগতম, ${displayName}! ${t("onboarding.welcomeTitleRest")}`
      : `Welcome, ${displayName}! ${t("onboarding.welcomeTitleRest")}`;

  return (
    <div className="flex flex-col items-center text-center">
      <FarmerPhoneIllustration className="mb-6 h-36 w-44 sm:h-40 sm:w-48" />
      <h2 className="text-xl font-semibold text-krishi-ink dark:text-krishi-dark-text sm:text-2xl">
        {title}
      </h2>
      <p className="mt-3 max-w-sm text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70 sm:text-base">
        {t("onboarding.welcomeSubtitle")}
      </p>
      <Button
        type="button"
        size="lg"
        className="mt-8 min-h-[44px] w-full sm:w-auto sm:min-w-[200px]"
        onClick={onContinue}
      >
        {t("onboarding.continue")}
      </Button>
    </div>
  );
}
