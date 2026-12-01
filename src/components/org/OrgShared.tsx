"use client";

import { cn } from "@/lib/utils";

interface OrgPageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function OrgPageHeader({
  title,
  description,
  action,
}: OrgPageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text md:text-3xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-2 text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

interface OrgStatCardProps {
  label: string;
  value: string;
  sub?: string;
  alert?: boolean;
}

export function OrgStatCard({ label, value, sub, alert }: OrgStatCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-krishi-mist bg-white p-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
        alert && "border-[#C44536]/40 bg-[#C44536]/5"
      )}
    >
      <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
        {label}
      </p>
      <p
        className={cn(
          "mt-1 font-mono text-2xl font-semibold",
          alert
            ? "text-[#C44536]"
            : "text-krishi-canopy dark:text-krishi-sprout"
        )}
      >
        {value}
      </p>
      {sub ? (
        <p className="mt-1 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
          {sub}
        </p>
      ) : null}
    </div>
  );
}
