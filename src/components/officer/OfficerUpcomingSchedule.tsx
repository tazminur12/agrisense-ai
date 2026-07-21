"use client";

import Link from "next/link";
import { CalendarDays, ChevronRight, Megaphone } from "lucide-react";
import type { UpcomingScheduleItem } from "@/components/officer/officer-data";
import { Badge } from "@/components/ui/badge";
import { formatDisplayDate } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";

interface OfficerUpcomingScheduleProps {
  items: UpcomingScheduleItem[];
}

export function OfficerUpcomingSchedule({ items }: OfficerUpcomingScheduleProps) {
  const { t, lang } = useLanguage();

  return (
    <section className="overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <div className="border-b border-krishi-mist/80 px-4 py-4 dark:border-krishi-dark-border sm:px-5">
        <h2 className="text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">
          {t("officer.overviewUpcomingTitle")}
        </h2>
        <p className="mt-0.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
          {t("officer.overviewUpcomingSub")}
        </p>
      </div>
      <div className="p-4 sm:p-5">
        {items.length === 0 ? (
          <p className="rounded-xl border border-dashed border-krishi-mist px-4 py-8 text-center text-sm text-krishi-ink/50 dark:border-krishi-dark-border dark:text-krishi-dark-text/50">
            {t("officer.overviewUpcomingEmpty")}
          </p>
        ) : (
          <ul className="space-y-2">
            {items.slice(0, 4).map((item) => {
              const Icon = item.kind === "training" ? CalendarDays : Megaphone;
              const title = lang === "bn" ? item.titleBn : item.titleEn;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-3 rounded-xl border border-krishi-mist/80 bg-krishi-rice/25 p-3 transition-all hover:border-krishi-soil/30 hover:shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-bg/25"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-krishi-soil/10 text-krishi-soil dark:bg-krishi-sun/15 dark:text-krishi-sun">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-[10px]">
                          {item.kind === "training"
                            ? t("officer.overviewPriorityTraining")
                            : t("officer.overviewPriorityAnnouncement")}
                        </Badge>
                        {item.scheduled ? (
                          <Badge variant="warning" className="text-[10px]">
                            {t("officer.scheduled")}
                          </Badge>
                        ) : null}
                      </div>
                      <p className="mt-1 line-clamp-1 text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                        {title}
                      </p>
                      <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                        {formatDisplayDate(new Date(item.date), lang)}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-krishi-ink/30 group-hover:translate-x-0.5 dark:text-krishi-dark-text/30" />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
