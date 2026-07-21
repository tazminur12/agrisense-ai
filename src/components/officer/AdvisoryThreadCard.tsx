"use client";

import { Clock, MessageSquare } from "lucide-react";
import type { AdvisoryThread } from "@/components/officer/officer-data";
import { Badge } from "@/components/ui/badge";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

interface AdvisoryThreadCardProps {
  thread: AdvisoryThread;
  selected: boolean;
  onSelect: () => void;
}

export function AdvisoryThreadCard({ thread, selected, onSelect }: AdvisoryThreadCardProps) {
  const { t, lang } = useLanguage();
  const lastMessage = thread.messages[thread.messages.length - 1];
  const isOpen = thread.status === "open";

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "group flex w-full gap-3 rounded-2xl border p-3.5 text-left transition-all sm:p-4",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-soil focus-visible:ring-offset-2 dark:focus-visible:ring-krishi-sun",
        selected
          ? "border-krishi-soil bg-linear-to-r from-krishi-soil/8 to-krishi-sun/5 shadow-md ring-1 ring-krishi-soil/20 dark:border-krishi-sun dark:from-krishi-sun/10 dark:to-krishi-soil/5 dark:ring-krishi-sun/20"
          : "border-krishi-mist/80 bg-white hover:-translate-y-0.5 hover:border-krishi-soil/30 hover:shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
      )}
    >
      <div
        className={cn(
          "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
          isOpen
            ? "bg-krishi-soil/10 text-krishi-soil dark:bg-krishi-sun/15 dark:text-krishi-sun"
            : "bg-krishi-mist/70 text-krishi-ink/45 dark:bg-krishi-dark-border dark:text-krishi-dark-text/45"
        )}
      >
        <MessageSquare className="h-5 w-5" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="truncate font-semibold text-krishi-ink dark:text-krishi-dark-text">
            {lang === "bn" ? thread.farmerNameBn : thread.farmerNameEn}
          </p>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <Badge variant={thread.priority === "urgent" ? "danger" : "secondary"} className="text-[10px]">
              {thread.priority === "urgent"
                ? t("officer.filterUrgent")
                : t("officer.filterNormal")}
            </Badge>
            <Badge variant={isOpen ? "warning" : "success"} className="text-[10px]">
              {isOpen ? t("officer.advisoryStatusOpen") : t("officer.advisoryStatusResolved")}
            </Badge>
          </div>
        </div>

        <p className="mt-1 line-clamp-2 text-sm leading-snug text-krishi-ink/70 dark:text-krishi-dark-text/70">
          {lang === "bn" ? thread.subjectBn : thread.subjectEn}
        </p>

        {lastMessage ? (
          <p className="mt-1.5 line-clamp-1 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {lang === "bn" ? lastMessage.textBn : lastMessage.textEn}
          </p>
        ) : null}

        <p className="mt-2 flex items-center gap-1 text-[11px] text-krishi-ink/45 dark:text-krishi-dark-text/45">
          <Clock className="h-3 w-3" />
          {formatRelativeTime(thread.createdAt, lang)}
          <span aria-hidden>·</span>
          <span>
            {thread.messages.length} {t("officer.advisoryMessages")}
          </span>
        </p>
      </div>
    </button>
  );
}
