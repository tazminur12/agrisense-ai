"use client";

import { Calendar, ClipboardList, MapPin, Users } from "lucide-react";
import type { TrainingSession } from "@/components/officer/officer-data";
import {
  regionUnionOptions,
  trainingSessionTypeLabel,
} from "@/components/officer/officer-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDisplayDate, formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";

interface TrainingSessionDetailPanelProps {
  session: TrainingSession;
  onBack?: () => void;
}

export function TrainingSessionDetailPanel({ session, onBack }: TrainingSessionDetailPanelProps) {
  const { t, lang } = useLanguage();
  const title = lang === "bn" ? session.titleBn : session.titleEn;
  const description = lang === "bn" ? session.descriptionBn : session.descriptionEn;
  const location = lang === "bn" ? session.locationBn : session.locationEn;
  const typeLabel = trainingSessionTypeLabel(session.sessionType, lang);
  const union = session.unionValue
    ? regionUnionOptions.find((u) => u.value === session.unionValue)
    : null;
  const unionLabel = union ? (lang === "bn" ? union.bn : union.en) : null;

  return (
    <div className="flex h-full min-h-[480px] flex-col overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-lg dark:border-krishi-dark-border dark:bg-krishi-dark-surface lg:min-h-[calc(100vh-18rem)]">
      <div className="border-b border-krishi-mist/80 bg-linear-to-r from-krishi-soil/8 via-krishi-rice to-krishi-sun/5 px-4 py-4 dark:border-krishi-dark-border dark:from-krishi-soil/15 dark:via-krishi-dark-surface dark:to-krishi-sun/5 sm:px-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="inline-flex items-center rounded-full border border-krishi-soil/20 bg-krishi-soil/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-krishi-soil dark:border-krishi-sun/25 dark:bg-krishi-sun/10 dark:text-krishi-sun">
              {t("officer.trainingDetailBadge")}
            </span>
            <h2 className="mt-2 text-lg font-bold leading-snug text-krishi-ink dark:text-krishi-dark-text sm:text-xl">
              {title}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <Badge variant={session.past ? "secondary" : "success"}>
                {session.past ? t("officer.completed") : t("officer.trainingUpcomingBadge")}
              </Badge>
              <Badge variant="outline">{typeLabel}</Badge>
              {unionLabel ? (
                <span className="text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
                  {unionLabel}
                </span>
              ) : null}
            </div>
          </div>
          {onBack ? (
            <Button type="button" variant="outline" size="sm" className="shrink-0 lg:hidden" onClick={onBack}>
              {t("officer.trainingBackToList")}
            </Button>
          ) : null}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        <div className="rounded-2xl border border-krishi-mist/80 bg-krishi-rice/30 p-5 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/30">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-krishi-soil dark:text-krishi-sun">
            <ClipboardList className="h-4 w-4" />
            {t("officer.sessionDesc")}
          </div>
          <p className="whitespace-pre-wrap text-base leading-relaxed text-krishi-ink/85 dark:text-krishi-dark-text/85">
            {description}
          </p>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <StatTile
            icon={Calendar}
            label={t("officer.sessionDate")}
            value={formatDisplayDate(new Date(session.date), lang)}
          />
          <StatTile icon={MapPin} label={t("officer.sessionLocation")} value={location} />
          <StatTile
            icon={Users}
            label={t("officer.invited")}
            value={`${formatNumber(session.invitedCount, lang)} ${t("officer.farmersReached")}`}
          />
        </div>

        {session.past && (session.attendanceNotesBn || session.attendanceNotesEn) ? (
          <div className="mt-5 rounded-xl border border-krishi-mist/80 bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
              {t("officer.trainingAttendanceNotes")}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75">
              {lang === "bn" ? session.attendanceNotesBn : session.attendanceNotesEn}
            </p>
          </div>
        ) : null}

        {!session.past ? (
          <div className="mt-5 rounded-xl border border-krishi-sun/30 bg-krishi-sun/10 p-4 dark:border-krishi-sun/20 dark:bg-krishi-sun/5">
            <p className="text-sm font-semibold text-krishi-soil dark:text-krishi-sun">
              {t("officer.trainingUpcomingHint")}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function StatTile({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Calendar;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-krishi-mist/80 bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <Icon className="h-4 w-4 text-krishi-soil dark:text-krishi-sun" />
      <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold leading-snug text-krishi-ink dark:text-krishi-dark-text">
        {value}
      </p>
    </div>
  );
}
