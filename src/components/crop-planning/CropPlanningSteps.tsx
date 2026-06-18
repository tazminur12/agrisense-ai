"use client";

import { ClipboardList, Search, Sprout } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

export type CropPlanningStep = 1 | 2 | 3;

interface CropPlanningStepsProps {
  currentStep: CropPlanningStep;
}

const steps = [
  { step: 1 as const, icon: ClipboardList, labelKey: "cropPlanning.stepInput" as const },
  { step: 2 as const, icon: Search, labelKey: "cropPlanning.stepAnalyze" as const },
  { step: 3 as const, icon: Sprout, labelKey: "cropPlanning.stepResults" as const },
];

export function CropPlanningSteps({ currentStep }: CropPlanningStepsProps) {
  const { lang, t } = useLanguage();

  return (
    <ol className="flex items-center justify-between gap-2 sm:gap-4" aria-label={t("cropPlanning.stepsLabel")}>
      {steps.map(({ step, icon: Icon, labelKey }, index) => {
        const isActive = step === currentStep;
        const isComplete = step < currentStep;

        return (
          <li key={step} className="flex flex-1 items-center gap-2 sm:gap-3">
            <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5 text-center sm:flex-row sm:text-left">
              <div
                className={cn(
                  "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                  isActive || isComplete
                    ? "border-krishi-leaf bg-krishi-canopy/10 dark:bg-krishi-leaf/15"
                    : "border-krishi-mist bg-white dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4",
                    isActive || isComplete
                      ? "text-krishi-canopy dark:text-krishi-sprout"
                      : "text-krishi-ink/40 dark:text-krishi-dark-text/40"
                  )}
                  aria-hidden
                />
                <span
                  className={cn(
                    "absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold",
                    isActive || isComplete
                      ? "bg-krishi-canopy text-white dark:bg-krishi-leaf dark:text-krishi-dark-bg"
                      : "bg-krishi-mist text-krishi-ink/50 dark:bg-krishi-dark-border dark:text-krishi-dark-text/50"
                  )}
                >
                  {lang === "bn"
                    ? ["০১", "০২", "০৩"][step - 1]
                    : `0${step}`}
                </span>
              </div>
              <span
                className={cn(
                  "text-xs font-medium sm:text-sm",
                  isActive
                    ? "text-krishi-canopy dark:text-krishi-sprout"
                    : isComplete
                      ? "text-krishi-ink/70 dark:text-krishi-dark-text/70"
                      : "text-krishi-ink/45 dark:text-krishi-dark-text/45"
                )}
              >
                {t(labelKey)}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                aria-hidden
                className={cn(
                  "hidden h-px flex-1 sm:block",
                  step < currentStep ? "bg-krishi-leaf" : "bg-krishi-mist dark:bg-krishi-dark-border"
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
