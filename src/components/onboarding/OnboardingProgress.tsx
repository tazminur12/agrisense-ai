"use client";

import type { WizardStep } from "@/lib/onboarding";
import { getProgressSteps } from "@/lib/onboarding";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types";

interface OnboardingProgressProps {
  currentStep: WizardStep;
  role?: UserRole;
  onStepClick?: (step: WizardStep) => void;
  completedSteps: WizardStep[];
}

export function OnboardingProgress({
  currentStep,
  role,
  onStepClick,
  completedSteps,
}: OnboardingProgressProps) {
  const { lang, t } = useLanguage();
  const steps = getProgressSteps(role);
  const currentIndex = steps.indexOf(currentStep);
  const displayIndex = currentIndex >= 0 ? currentIndex + 1 : steps.length;

  if (currentStep === "complete") return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
        <span>
          {lang === "bn"
            ? `${t("onboarding.step")} ${formatNumber(displayIndex, lang)} / ${formatNumber(steps.length, lang)}`
            : `${t("onboarding.step")} ${displayIndex} ${t("onboarding.of")} ${steps.length}`}
        </span>
        <span className="font-medium text-krishi-leaf">
          {formatNumber(Math.round((displayIndex / steps.length) * 100), lang)}%
        </span>
      </div>
      <div
        className="h-1.5 overflow-hidden rounded-full bg-krishi-mist dark:bg-krishi-dark-border"
        role="progressbar"
        aria-valuenow={displayIndex}
        aria-valuemin={1}
        aria-valuemax={steps.length}
      >
        <div
          className="h-full rounded-full bg-krishi-leaf transition-all duration-500 ease-out"
          style={{ width: `${(displayIndex / steps.length) * 100}%` }}
        />
      </div>
      <div className="flex justify-center gap-2">
        {steps.map((step, index) => {
          const isComplete = completedSteps.includes(step);
          const isCurrent = step === currentStep;
          const canClick = isComplete && !isCurrent;

          return (
            <button
              key={step}
              type="button"
              disabled={!canClick}
              onClick={() => canClick && onStepClick?.(step)}
              aria-label={`${t("onboarding.goToStep")} ${formatNumber(index + 1, lang)}`}
              aria-current={isCurrent ? "step" : undefined}
              className={cn(
                "h-2.5 rounded-full transition-all duration-300",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
                isCurrent ? "w-8 bg-krishi-canopy dark:bg-krishi-leaf" : "w-2.5",
                isComplete && !isCurrent
                  ? "bg-krishi-leaf hover:bg-krishi-canopy cursor-pointer"
                  : !isCurrent && "bg-krishi-mist dark:bg-krishi-dark-border",
                !canClick && !isCurrent && "cursor-default"
              )}
            />
          );
        })}
      </div>
    </div>
  );
}
