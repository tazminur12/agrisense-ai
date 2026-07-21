"use client";

import Link from "next/link";
import {
  CalendarDays,
  ChevronRight,
  ClipboardCheck,
  Megaphone,
  MessageSquare,
} from "lucide-react";
import type { OfficerActivityItem } from "@/components/officer/officer-data";
import { Button } from "@/components/ui/button";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";

const ACTIVITY_ICON = {
  verification: ClipboardCheck,
  message: MessageSquare,
  announcement: Megaphone,
  training: CalendarDays,
} as const;

interface OfficerRecentActivityFeedProps {
  items: OfficerActivityItem[];
}

export function OfficerRecentActivityFeed({ items }: OfficerRecentActivityFeedProps) {
  const { t, lang } = useLanguage();

  return (
    <section className="overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-krishi-mist/80 px-4 py-4 dark:border-krishi-dark-border sm:px-5">
        <div>
          <h2 className="text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">
            {t("officer.recentActivity")}
          </h2>
          <p className="mt-0.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
            {t("officer.overviewRecentActivitySub")}
          </p>
        </div>
        <Button variant="outline" size="sm" className="h-10" asChild>
          <Link href="/officer/verification">{t("officer.overviewViewAllActivity")}</Link>
        </Button>
      </div>
      <ul className="divide-y divide-krishi-mist/80 dark:divide-krishi-dark-border">
        {items.map((item) => {
          const Icon = ACTIVITY_ICON[item.type];
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                className="group flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-krishi-rice/40 dark:hover:bg-krishi-dark-bg/30 sm:px-5 sm:py-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-krishi-soil/10 text-krishi-soil dark:bg-krishi-sun/15 dark:text-krishi-sun">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium leading-snug text-krishi-ink dark:text-krishi-dark-text">
                    {lang === "bn" ? item.titleBn : item.titleEn}
                  </p>
                  <p className="mt-0.5 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                    {formatRelativeTime(new Date(item.at), lang)}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-krishi-ink/30 transition-transform group-hover:translate-x-0.5 dark:text-krishi-dark-text/30" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
