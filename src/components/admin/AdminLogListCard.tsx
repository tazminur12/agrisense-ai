"use client";

import {
  ChevronRight,
  Clock,
  User,
} from "lucide-react";
import type { AdminLog } from "@/components/admin/admin-data";
import {
  EVENT_ACCENT,
  EVENT_BORDER,
  EVENT_ICON,
  EVENT_LABEL,
  EVENT_RING,
  EVENT_VARIANT,
  getLogUserInitial,
  isLogToday,
  isSystemUser,
} from "@/components/admin/admin-logs-ui";
import { Badge } from "@/components/ui/badge";
import { formatLogTimestamp } from "@/lib/format-date";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

interface AdminLogListCardProps {
  log: AdminLog;
  onSelect: (log: AdminLog) => void;
  highlight?: boolean;
}

export function AdminLogListCard({ log, onSelect, highlight }: AdminLogListCardProps) {
  const { lang, t } = useLanguage();
  const Icon = EVENT_ICON[log.eventType];
  const today = isLogToday(log.timestamp);
  const system = isSystemUser(log.userName);

  return (
    <button
      type="button"
      onClick={() => onSelect(log)}
      className={cn(
        "group relative w-full overflow-hidden rounded-2xl border border-l-4 bg-white text-left shadow-sm transition-all hover:border-krishi-leaf/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:bg-krishi-dark-surface dark:focus-visible:ring-offset-krishi-dark-bg",
        EVENT_BORDER[log.eventType],
        EVENT_RING[log.eventType],
        highlight && "ring-2 ring-krishi-danger/20",
        "border-krishi-mist dark:border-krishi-dark-border"
      )}
    >
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-krishi-leaf/8 blur-2xl"
        aria-hidden
      />

      <div className="relative flex items-start gap-3 p-4 sm:gap-4">
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
            EVENT_ACCENT[log.eventType]
          )}
        >
          <Icon className="h-5 w-5" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={EVENT_VARIANT[log.eventType]} className="shrink-0">
                  {t(EVENT_LABEL[log.eventType])}
                </Badge>
                {today && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-krishi-sprout/20 px-2 py-0.5 text-xs font-medium text-krishi-canopy dark:text-krishi-sprout">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-krishi-leaf" />
                    {t("admin.logToday")}
                  </span>
                )}
              </div>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
                {log.details}
              </p>
            </div>
            <ChevronRight className="mt-1 hidden h-4 w-4 shrink-0 text-krishi-ink/25 transition-transform group-hover:translate-x-0.5 group-hover:text-krishi-leaf sm:block dark:text-krishi-dark-text/25" />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
            <span className="inline-flex items-center gap-1.5">
              <div
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold",
                  system
                    ? "bg-krishi-ink/10 text-krishi-ink/70 dark:bg-krishi-dark-border dark:text-krishi-dark-text/70"
                    : "bg-krishi-mist text-krishi-canopy dark:bg-krishi-dark-border dark:text-krishi-sprout"
                )}
              >
                {getLogUserInitial(log.userName)}
              </div>
              <User className="h-3 w-3 shrink-0 opacity-60" />
              <span className="truncate">{log.userName}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-krishi-leaf">
              <Clock className="h-3 w-3 shrink-0" />
              {formatRelativeTime(log.timestamp, lang)}
            </span>
            <span className="font-mono text-[11px] opacity-70">
              {formatLogTimestamp(log.timestamp, lang)}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}
