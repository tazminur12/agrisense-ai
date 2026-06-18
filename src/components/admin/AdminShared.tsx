"use client";

import { cn } from "@/lib/utils";

interface AdminPageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function AdminPageHeader({
  title,
  description,
  action,
}: AdminPageHeaderProps) {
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

interface AdminStatCardProps {
  label: string;
  value: string;
  sub?: string;
  trend?: string;
  alert?: boolean;
}

export function AdminStatCard({
  label,
  value,
  sub,
  trend,
  alert,
}: AdminStatCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-krishi-mist bg-white p-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
        alert && "border-krishi-danger/30"
      )}
    >
      <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
        {label}
      </p>
      <p className="mt-1 font-mono text-2xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
        {value}
      </p>
      {(sub || trend) && (
        <p
          className={cn(
            "mt-1 text-xs",
            trend?.startsWith("+")
              ? "text-krishi-leaf"
              : "text-krishi-ink/50 dark:text-krishi-dark-text/50"
          )}
        >
          {trend ?? sub}
        </p>
      )}
    </div>
  );
}

interface AdminPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  label: string;
}

export function AdminPagination({
  page,
  totalPages,
  onPageChange,
  label,
}: AdminPaginationProps) {
  return (
    <div className="flex items-center justify-between gap-3 py-3 text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
      <span>{label}</span>
      <div className="flex gap-1">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="rounded-lg border border-krishi-mist px-2.5 py-1 disabled:opacity-40 dark:border-krishi-dark-border"
        >
          ←
        </button>
        <span className="flex items-center px-2 font-mono">
          {page}/{totalPages}
        </span>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="rounded-lg border border-krishi-mist px-2.5 py-1 disabled:opacity-40 dark:border-krishi-dark-border"
        >
          →
        </button>
      </div>
    </div>
  );
}

export function exportToCsv(filename: string, headers: string[], rows: string[][]) {
  const csv = [headers, ...rows]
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
