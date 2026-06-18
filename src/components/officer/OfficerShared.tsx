"use client";

import { cn } from "@/lib/utils";

interface OfficerPageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function OfficerPageHeader({
  title,
  description,
  action,
}: OfficerPageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text md:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-2 text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

interface OfficerStatCardProps {
  label: string;
  value: string;
  sub?: string;
  alert?: boolean;
}

export function OfficerStatCard({
  label,
  value,
  sub,
  alert,
}: OfficerStatCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-krishi-mist bg-white p-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
        alert && "border-krishi-danger/40 bg-krishi-danger/5"
      )}
    >
      <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
        {label}
      </p>
      <p
        className={cn(
          "mt-1 font-mono text-2xl font-semibold",
          alert
            ? "text-krishi-danger"
            : "text-krishi-soil dark:text-krishi-sun"
        )}
      >
        {value}
      </p>
      {sub && (
        <p className="mt-1 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
          {sub}
        </p>
      )}
    </div>
  );
}

export function exportOfficerReport(filename: string, rows: string[][]) {
  const headers = rows[0] ?? [];
  const data = rows.slice(1);
  const csv = [headers, ...data]
    .map((row) => row.map((c) => `"${c.replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function pickBnEn<T extends { bn: string; en: string }>(item: T, lang: "bn" | "en") {
  return lang === "bn" ? item.bn : item.en;
}

export function bilingual<T extends { bn: string; en: string }>(
  item: T,
  lang: "bn" | "en"
): string {
  return pickBnEn(item, lang);
}
