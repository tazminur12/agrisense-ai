"use client";

import { CropPlanningEmptyIllustration } from "@/components/illustrations/CropPlanningEmptyIllustration";
import { useLanguage } from "@/hooks/useLanguage";

export function CropPlanningEmptyState() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-krishi-mist bg-krishi-mist/20 px-6 py-12 text-center dark:border-krishi-dark-border dark:bg-krishi-dark-surface/50">
      <CropPlanningEmptyIllustration className="mb-4 h-24 w-28" />
      <h3 className="text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text">
        {t("cropPlanning.emptyTitle")}
      </h3>
      <p className="mt-2 max-w-sm text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
        {t("cropPlanning.emptyDesc")}
      </p>
    </div>
  );
}
