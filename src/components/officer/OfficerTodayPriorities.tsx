"use client";

import Link from "next/link";
import {
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Megaphone,
  MessageSquare,
} from "lucide-react";
import type { DashboardPriorityItem, DashboardPriorityKind } from "@/components/officer/officer-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDisplayDate } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

const KIND_ICON: Record<DashboardPriorityKind, typeof ClipboardCheck> = {
  verification: ClipboardCheck,
  advisory: MessageSquare,
  training: CalendarDays,
  announcement: Megaphone,
};

const KIND_LABEL: Record<DashboardPriorityKind, "officer.overviewPriorityVerification" | "officer.overviewPriorityAdvisory" | "officer.overviewPriorityTraining" | "officer.overviewPriorityAnnouncement"> = {
  verification: "officer.overviewPriorityVerification",
  advisory: "officer.overviewPriorityAdvisory",
  training: "officer.overviewPriorityTraining",
  announcement: "officer.overviewPriorityAnnouncement",
};

interface OfficerTodayPrioritiesProps {
  items: DashboardPriorityItem[];
}

export function OfficerTodayPriorities({ items }: OfficerTodayPrioritiesProps) {
  const { t, lang } = useLanguage();

  return (
    <section className="overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-krishi-mist/80 bg-linear-to-r from-krishi-soil/5 via-krishi-rice/50 to-krishi-sun/5 px-4 py-4 dark:border-krishi-dark-border dark:from-krishi-soil/10 dark:via-krishi-dark-surface dark:to-krishi-sun/5 sm:px-5">
        <div>
          <h2 className="text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">
            {t("officer.overviewTodayPriorities")}
          </h2>
          <p className="mt-0.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
            {t("officer.overviewTodayPrioritiesSub")}
          </p>
        </div>
        <Badge variant="secondary" className="font-data">
          {items.length}
        </Badge>
      </div>

      <div className="p-4 sm:p-5">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-krishi-sprout/40 bg-krishi-sprout/5 px-6 py-10 text-center dark:border-krishi-sprout/25 dark:bg-krishi-sprout/5">
            <CheckCircle2 className="h-10 w-10 text-krishi-leaf" />
            <p className="mt-3 text-sm font-semibold text-krishi-canopy dark:text-krishi-sprout">
              {t("officer.overviewPrioritiesEmpty")}
            </p>
          </div>
        ) : (
          <ul className="space-y-2.5">
            {items.map((item) => {
              const Icon = KIND_ICON[item.kind];
              const title = lang === "bn" ? item.titleBn : item.titleEn;
              const meta = lang === "bn" ? item.metaBn : item.metaEn;

              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className={cn(
                      "group flex items-center gap-3 rounded-xl border p-3.5 transition-all sm:p-4",
                      "hover:-translate-y-0.5 hover:border-krishi-soil/30 hover:shadow-md",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-soil focus-visible:ring-offset-2 dark:focus-visible:ring-krishi-sun",
                      item.urgent
                        ? "border-krishi-danger/25 bg-krishi-danger/5 dark:border-krishi-danger/30 dark:bg-krishi-danger/10"
                        : "border-krishi-mist/80 bg-krishi-rice/30 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/30"
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                        item.urgent
                          ? "bg-krishi-danger/15 text-krishi-danger"
                          : "bg-krishi-soil/10 text-krishi-soil dark:bg-krishi-sun/15 dark:text-krishi-sun"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
                          {t(KIND_LABEL[item.kind])}
                        </span>
                        {item.urgent ? (
                          <Badge variant="danger" className="text-[10px]">
                            {t("officer.filterUrgent")}
                          </Badge>
                        ) : null}
                      </div>
                      <p className="mt-0.5 line-clamp-1 font-semibold text-krishi-ink dark:text-krishi-dark-text">
                        {title}
                      </p>
                      <p className="mt-0.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
                        {meta} · {formatDisplayDate(new Date(item.sortAt), lang)}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-krishi-ink/30 transition-transform group-hover:translate-x-0.5 dark:text-krishi-dark-text/30" />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        {items.length > 0 ? (
          <div className="mt-4 flex justify-end">
            <Button variant="outline" size="sm" className="h-10" asChild>
              <Link href="/officer/verification">{t("officer.goToQueue")}</Link>
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
