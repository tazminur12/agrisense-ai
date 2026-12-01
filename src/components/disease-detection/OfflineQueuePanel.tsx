"use client";

import { CloudUpload, Loader2, Trash2, WifiOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import type { QueuedDiseaseUpload } from "@/lib/offline/upload-queue";
import { formatDisplayDate } from "@/lib/format-date";
import { cn } from "@/lib/utils";

interface OfflineQueuePanelProps {
  items: QueuedDiseaseUpload[];
  online: boolean;
  syncing: boolean;
  onSync: () => void;
  onRemove: (id: string) => void;
}

export function OfflineQueuePanel({
  items,
  online,
  syncing,
  onSync,
  onRemove,
}: OfflineQueuePanelProps) {
  const { lang, t } = useLanguage();

  if (items.length === 0) return null;

  return (
    <section
      className="rounded-2xl border border-krishi-mist/80 bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-5"
      aria-label={t("offline.queueTitle")}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-base font-semibold text-krishi-ink dark:text-krishi-dark-text">
            <WifiOff className="h-4 w-4 text-krishi-sun" aria-hidden />
            {t("offline.queueTitle")}
          </h2>
          <p className="mt-1 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {t("offline.queueSubtitle").replace("{count}", String(items.length))}
          </p>
        </div>
        <Button
          type="button"
          className="h-11 min-h-11 gap-2 bg-krishi-canopy hover:bg-krishi-leaf"
          disabled={!online || syncing}
          onClick={onSync}
        >
          {syncing ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <CloudUpload className="h-4 w-4" />
          )}
          {syncing ? t("offline.syncing") : t("offline.syncNow")}
        </Button>
      </div>

      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex items-start justify-between gap-3 rounded-xl border border-krishi-mist/70 px-3 py-3 dark:border-krishi-dark-border"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                {item.fileName}
              </p>
              <p className="mt-1 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                {formatDisplayDate(new Date(item.createdAt), lang)} ·{" "}
                <span
                  className={cn(
                    "font-medium",
                    item.status === "failed" && "text-[#C44536]",
                    item.status === "syncing" && "text-krishi-leaf",
                    item.status === "pending" && "text-krishi-sun"
                  )}
                >
                  {item.status === "pending"
                    ? t("offline.statusPending")
                    : item.status === "syncing"
                      ? t("offline.statusSyncing")
                      : t("offline.statusFailed")}
                </span>
              </p>
              {item.lastError ? (
                <p className="mt-1 line-clamp-2 text-xs text-[#C44536]">
                  {item.lastError}
                </p>
              ) : null}
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-10 w-10 shrink-0"
              onClick={() => onRemove(item.id)}
              aria-label={t("offline.remove")}
              disabled={item.status === "syncing"}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
