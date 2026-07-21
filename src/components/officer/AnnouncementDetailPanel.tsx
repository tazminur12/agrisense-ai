"use client";

import { Calendar, Megaphone, Send, Users } from "lucide-react";
import type { OfficerAnnouncement } from "@/components/officer/officer-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDisplayDate, formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";

interface AnnouncementDetailPanelProps {
  announcement: OfficerAnnouncement;
  onBack?: () => void;
}

export function AnnouncementDetailPanel({ announcement, onBack }: AnnouncementDetailPanelProps) {
  const { t, lang } = useLanguage();
  const title = lang === "bn" ? announcement.titleBn : announcement.titleEn;
  const body = lang === "bn" ? announcement.bodyBn : announcement.bodyEn;
  const audience = lang === "bn" ? announcement.audienceBn : announcement.audienceEn;

  return (
    <div className="flex h-full min-h-[480px] flex-col overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-lg dark:border-krishi-dark-border dark:bg-krishi-dark-surface lg:min-h-[calc(100vh-18rem)]">
      <div className="border-b border-krishi-mist/80 bg-linear-to-r from-krishi-soil/8 via-krishi-rice to-krishi-sun/5 px-4 py-4 dark:border-krishi-dark-border dark:from-krishi-soil/15 dark:via-krishi-dark-surface dark:to-krishi-sun/5 sm:px-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="inline-flex items-center rounded-full border border-krishi-soil/20 bg-krishi-soil/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-krishi-soil dark:border-krishi-sun/25 dark:bg-krishi-sun/10 dark:text-krishi-sun">
              {t("officer.announcementsDetailBadge")}
            </span>
            <h2 className="mt-2 text-lg font-bold leading-snug text-krishi-ink dark:text-krishi-dark-text sm:text-xl">
              {title}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
                <Users className="h-3.5 w-3.5" />
                {audience}
              </span>
            </div>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-2">
            {onBack ? (
              <Button type="button" variant="outline" size="sm" className="lg:hidden" onClick={onBack}>
                {t("officer.announcementsBackToList")}
              </Button>
            ) : null}
            <div className="flex flex-wrap justify-end gap-1.5">
              {announcement.scheduled ? (
                <Badge variant="warning">{t("officer.scheduled")}</Badge>
              ) : (
                <Badge variant="success">{t("officer.announcementsStatusSent")}</Badge>
              )}
              {announcement.priority === "urgent" ? (
                <Badge variant="danger">{t("officer.filterUrgent")}</Badge>
              ) : (
                <Badge variant="secondary">{t("officer.filterNormal")}</Badge>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        <div className="rounded-2xl border border-krishi-mist/80 bg-krishi-rice/30 p-5 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/30">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-krishi-soil dark:text-krishi-sun">
            <Megaphone className="h-4 w-4" />
            {t("officer.annBody")}
          </div>
          <p className="whitespace-pre-wrap text-base leading-relaxed text-krishi-ink/85 dark:text-krishi-dark-text/85">
            {body}
          </p>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <StatTile
            icon={Send}
            label={
              announcement.scheduled
                ? t("officer.announcementsScheduledFor")
                : t("officer.announcementsSentAt")
            }
            value={formatDisplayDate(
              new Date(
                announcement.scheduled && announcement.scheduledFor
                  ? announcement.scheduledFor
                  : announcement.sentAt
              ),
              lang
            )}
          />
          <StatTile
            icon={Users}
            label={t("officer.reach")}
            value={
              announcement.scheduled
                ? t("officer.announcementsPendingReach")
                : `${formatNumber(announcement.reachCount, lang)} ${t("officer.farmersReached")}`
            }
          />
          <StatTile
            icon={Calendar}
            label={t("officer.annAudience")}
            value={audience}
          />
        </div>
      </div>
    </div>
  );
}

function StatTile({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Send;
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
