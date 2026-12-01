"use client";

import { Clock, MessageSquare } from "lucide-react";
import {
  isAdvisoryActive,
  type AdvisoryThread,
} from "@/components/officer/officer-data";
import type { AdvisoryViewer } from "@/context/AdvisoryContext";
import { Badge } from "@/components/ui/badge";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

const CATEGORY_KEYS: Record<AdvisoryThread["category"], TranslationKey> = {
  disease: "advice.catDisease",
  fertilizer: "advice.catFertilizer",
  weather: "advice.catWeather",
  pest: "advice.catPest",
  storage: "advice.catStorage",
  general: "advice.catGeneral",
};

const STATUS_KEYS: Record<AdvisoryThread["status"], TranslationKey> = {
  awaiting_officer: "advice.statusAwaitingOfficer",
  awaiting_farmer: "advice.statusAwaitingFarmer",
  resolved: "advice.statusResolved",
};

interface AdvisoryThreadCardProps {
  thread: AdvisoryThread;
  selected: boolean;
  onSelect: () => void;
  viewer: AdvisoryViewer;
}

export function AdvisoryThreadCard({
  thread,
  selected,
  onSelect,
  viewer,
}: AdvisoryThreadCardProps) {
  const { t, lang } = useLanguage();
  const lastMessage = thread.messages[thread.messages.length - 1];
  const active = isAdvisoryActive(thread.status);
  const unread =
    viewer === "officer" ? thread.unreadByOfficer : thread.unreadByFarmer;
  const titleName =
    viewer === "officer"
      ? lang === "bn"
        ? thread.farmerNameBn
        : thread.farmerNameEn
      : lang === "bn"
        ? thread.officerNameBn
        : thread.officerNameEn;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "group flex w-full gap-3 rounded-2xl border p-3.5 text-left transition-all sm:p-4",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-soil focus-visible:ring-offset-2 dark:focus-visible:ring-krishi-sun",
        selected
          ? "border-krishi-soil bg-linear-to-r from-krishi-soil/8 to-krishi-sun/5 shadow-md ring-1 ring-krishi-soil/20 dark:border-krishi-sun dark:from-krishi-sun/10 dark:to-krishi-soil/5 dark:ring-krishi-sun/20"
          : "border-krishi-mist/80 bg-white hover:-translate-y-0.5 hover:border-krishi-soil/30 hover:shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
        unread && !selected && "border-krishi-leaf/40 bg-krishi-canopy/5"
      )}
    >
      <div
        className={cn(
          "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
          active
            ? "bg-krishi-soil/10 text-krishi-soil dark:bg-krishi-sun/15 dark:text-krishi-sun"
            : "bg-krishi-mist/70 text-krishi-ink/45 dark:bg-krishi-dark-border dark:text-krishi-dark-text/45"
        )}
      >
        <MessageSquare className="h-5 w-5" aria-hidden />
        {unread ? (
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-krishi-sun ring-2 ring-white dark:ring-krishi-dark-surface" />
        ) : null}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="truncate font-semibold text-krishi-ink dark:text-krishi-dark-text">
            {titleName}
          </p>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <Badge
              variant={thread.priority === "urgent" ? "danger" : "secondary"}
              className="text-[10px]"
            >
              {thread.priority === "urgent"
                ? t("officer.filterUrgent")
                : t("officer.filterNormal")}
            </Badge>
            <Badge
              variant={
                thread.status === "resolved"
                  ? "success"
                  : thread.status === "awaiting_officer"
                    ? "warning"
                    : "secondary"
              }
              className="text-[10px]"
            >
              {t(STATUS_KEYS[thread.status])}
            </Badge>
          </div>
        </div>

        <p className="mt-1 line-clamp-2 text-sm leading-snug text-krishi-ink/70 dark:text-krishi-dark-text/70">
          {lang === "bn" ? thread.subjectBn : thread.subjectEn}
        </p>

        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          <Badge variant="secondary" className="text-[10px] font-normal">
            {t(CATEGORY_KEYS[thread.category])}
          </Badge>
          {unread ? (
            <span className="text-[10px] font-semibold text-krishi-leaf">
              {t("advice.unread")}
            </span>
          ) : null}
        </div>

        {lastMessage ? (
          <p className="mt-1.5 line-clamp-1 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {lang === "bn" ? lastMessage.textBn : lastMessage.textEn}
          </p>
        ) : null}

        <p className="mt-2 flex items-center gap-1 text-[11px] text-krishi-ink/45 dark:text-krishi-dark-text/45">
          <Clock className="h-3 w-3" aria-hidden />
          {formatRelativeTime(thread.updatedAt, lang)}
          <span aria-hidden>·</span>
          <span>
            {thread.messages.length} {t("advice.messages")}
          </span>
        </p>
      </div>
    </button>
  );
}
