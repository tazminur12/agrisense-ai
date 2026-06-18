"use client";

import { EmptyCropIllustration } from "@/components/illustrations/EmptyCropIllustration";

interface EmptyTabStateProps {
  title: string;
  description?: string;
}

export function EmptyTabState({ title, description }: EmptyTabStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <EmptyCropIllustration className="mb-4 h-20 w-24" />
      <p className="text-base font-medium text-krishi-ink dark:text-krishi-dark-text">
        {title}
      </p>
      {description && (
        <p className="mt-1 max-w-sm text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
          {description}
        </p>
      )}
    </div>
  );
}
