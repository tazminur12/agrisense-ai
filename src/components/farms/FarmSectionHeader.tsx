"use client";

interface FarmSectionHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function FarmSectionHeader({
  title,
  description,
  action,
}: FarmSectionHeaderProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text md:text-xl">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
