"use client";

import { JournalEmptyIllustration } from "@/components/illustrations/JournalEmptyIllustration";
import { useLanguage } from "@/hooks/useLanguage";

export function JournalEmptyState() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-krishi-mist px-6 py-14 text-center dark:border-krishi-dark-border">
      <JournalEmptyIllustration className="mb-5 h-24 w-28" />
      <h3 className="text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text">
        {t("journal.emptyTitle")}
      </h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
        {t("journal.emptyDesc")}
      </p>
    </div>
  );
}
