"use client";

import { EmptyCropIllustration } from "@/components/illustrations/EmptyCropIllustration";
import { useLanguage } from "@/hooks/useLanguage";

interface ChatEmptyStateProps {
  onSelectSuggestion: (text: string) => void;
}

const SUGGESTION_KEYS = [
  "assistant.suggest1",
  "assistant.suggest2",
  "assistant.suggest3",
  "assistant.suggest4",
] as const;

export function ChatEmptyState({ onSelectSuggestion }: ChatEmptyStateProps) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-8 text-center">
      <EmptyCropIllustration className="mb-6 h-24 w-28" />
      <h2 className="text-xl font-semibold text-krishi-ink dark:text-krishi-dark-text md:text-2xl">
        {t("assistant.greeting")}
      </h2>
      <p className="mt-2 max-w-md text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
        {t("pages.aiAssistantDesc")}
      </p>

      <div className="mt-8 grid w-full max-w-2xl gap-3 sm:grid-cols-2">
        {SUGGESTION_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => onSelectSuggestion(t(key))}
            className="min-h-[44px] rounded-xl border border-krishi-mist bg-white px-4 py-3 text-left text-sm transition-colors hover:border-krishi-leaf hover:bg-krishi-leaf/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:hover:border-krishi-leaf"
          >
            {t(key)}
          </button>
        ))}
      </div>
    </div>
  );
}
