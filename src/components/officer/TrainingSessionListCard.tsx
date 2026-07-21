"use client";

import { Calendar, Clock, MapPin, Users } from "lucide-react";
import type { TrainingSession } from "@/components/officer/officer-data";
import { trainingSessionTypeLabel } from "@/components/officer/officer-data";
import { Badge } from "@/components/ui/badge";
import { formatDisplayDate, formatNumber } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

interface TrainingSessionListCardProps {
  session: TrainingSession;
  selected: boolean;
  onSelect: () => void;
}

export function TrainingSessionListCard({
  session,
  selected,
  onSelect,
}: TrainingSessionListCardProps) {
  const { t, lang } = useLanguage();
  const title = lang === "bn" ? session.titleBn : session.titleEn;
  const description = lang === "bn" ? session.descriptionBn : session.descriptionEn;
  const location = lang === "bn" ? session.locationBn : session.locationEn;
  const typeLabel = trainingSessionTypeLabel(session.sessionType, lang);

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
          session.past
            ? "bg-krishi-ink/5 text-krishi-ink/45 dark:bg-krishi-dark-text/10 dark:text-krishi-dark-text/45"
            : "bg-krishi-soil/10 text-krishi-soil dark:bg-krishi-sun/15 dark:text-krishi-sun"
        )}
      >
        <Calendar className="h-5 w-5" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="line-clamp-1 font-semibold text-krishi-ink dark:text-krishi-dark-text">
            {title}
          </p>
          <div className="flex shrink-0 flex-wrap justify-end gap-1">
            <Badge variant={session.past ? "secondary" : "success"} className="text-[10px]">
              {session.past ? t("officer.completed") : t("officer.trainingUpcomingBadge")}
            </Badge>
            <Badge variant="outline" className="text-[10px]">
              {typeLabel}
            </Badge>
          </div>
        </div>

        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
          {description}
        </p>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-krishi-ink/45 dark:text-krishi-dark-text/45">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {formatDisplayDate(new Date(session.date), lang)}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {location}
          </span>
          <span className="inline-flex items-center gap-1 font-data font-semibold text-krishi-soil dark:text-krishi-sun">
            <Users className="h-3 w-3" />
            {formatNumber(session.invitedCount, lang)} {t("officer.invited")}
          </span>
        </div>
      </div>
    </button>
  );
}
