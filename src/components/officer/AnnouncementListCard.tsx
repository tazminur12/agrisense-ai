"use client";

import { Calendar, Clock, Megaphone, Users } from "lucide-react";
import type { OfficerAnnouncement } from "@/components/officer/officer-data";
import { Badge } from "@/components/ui/badge";
import { formatDisplayDate, formatNumber } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

interface AnnouncementListCardProps {
  item: OfficerAnnouncement;
  selected: boolean;
  onSelect: () => void;
}

export function AnnouncementListCard({ item, selected, onSelect }: AnnouncementListCardProps) {
  const { t, lang } = useLanguage();
  const title = lang === "bn" ? item.titleBn : item.titleEn;
  const body = lang === "bn" ? item.bodyBn : item.bodyEn;
  const displayDate = item.scheduled && item.scheduledFor
    ? new Date(item.scheduledFor)
    : new Date(item.sentAt);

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
          "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl",
          item.priority === "urgent"
            ? "bg-krishi-danger/10 text-krishi-danger"
            : "bg-krishi-soil/10 text-krishi-soil dark:bg-krishi-sun/15 dark:text-krishi-sun"
        )}
      >
        <Megaphone className="h-5 w-5" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="line-clamp-1 font-semibold text-krishi-ink dark:text-krishi-dark-text">
            {title}
          </p>
          <div className="flex shrink-0 flex-wrap justify-end gap-1">
            {item.scheduled ? (
              <Badge variant="warning" className="text-[10px]">
                {t("officer.scheduled")}
              </Badge>
            ) : null}
            {item.priority === "urgent" ? (
              <Badge variant="danger" className="text-[10px]">
                {t("officer.filterUrgent")}
              </Badge>
            ) : null}
          </div>
        </div>

        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
          {body}
        </p>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-krishi-ink/45 dark:text-krishi-dark-text/45">
          <span className="inline-flex items-center gap-1">
            <Users className="h-3 w-3" />
            {lang === "bn" ? item.audienceBn : item.audienceEn}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {formatDisplayDate(displayDate, lang)}
          </span>
          {!item.scheduled ? (
            <span className="font-data font-semibold text-krishi-soil dark:text-krishi-sun">
              {formatNumber(item.reachCount, lang)} {t("officer.farmersReached")}
            </span>
          ) : null}
        </div>
      </div>

      {item.scheduled && !selected ? (
        <Calendar className="mt-1 h-4 w-4 shrink-0 text-krishi-sun" aria-hidden />
      ) : null}
    </button>
  );
}
