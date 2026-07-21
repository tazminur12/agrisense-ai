"use client";

import Link from "next/link";
import {
  CalendarRange,
  Droplets,
  Sprout,
  Wheat,
} from "lucide-react";
import {
  getSeasonEventStatus,
  seasonCalendarEvents,
  type SeasonCalendarEvent,
  type SeasonEventType,
} from "@/components/officer/officer-data";
import { Badge } from "@/components/ui/badge";
import { formatDisplayDate } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

const TYPE_ICON: Record<SeasonEventType, typeof Sprout> = {
  aman: Sprout,
  boro: Wheat,
  spray: Droplets,
  harvest: CalendarRange,
};

const TYPE_LABEL: Record<
  SeasonEventType,
  "officer.seasonTypeAman" | "officer.seasonTypeBoro" | "officer.seasonTypeSpray" | "officer.seasonTypeHarvest"
> = {
  aman: "officer.seasonTypeAman",
  boro: "officer.seasonTypeBoro",
  spray: "officer.seasonTypeSpray",
  harvest: "officer.seasonTypeHarvest",
};

const STATUS_VARIANT = {
  active: "success" as const,
  upcoming: "warning" as const,
  past: "secondary" as const,
};

const STATUS_KEY = {
  active: "officer.seasonStatusActive",
  upcoming: "officer.seasonStatusUpcoming",
  past: "officer.seasonStatusPast",
} as const;

export function OfficerSeasonCalendar() {
  const { t } = useLanguage();

  const sorted = [...seasonCalendarEvents].sort((a, b) => {
    const order = { active: 0, upcoming: 1, past: 2 };
    const sa = getSeasonEventStatus(a);
    const sb = getSeasonEventStatus(b);
    if (order[sa] !== order[sb]) return order[sa] - order[sb];
    return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
  });

  return (
    <section className="overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <div className="border-b border-krishi-mist/80 bg-linear-to-r from-krishi-leaf/5 via-krishi-rice/50 to-krishi-sun/5 px-4 py-4 dark:border-krishi-dark-border dark:from-krishi-leaf/10 dark:via-krishi-dark-surface dark:to-krishi-sun/5 sm:px-5">
        <h2 className="text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">
          {t("officer.overviewSeasonTitle")}
        </h2>
        <p className="mt-0.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
          {t("officer.overviewSeasonSub")}
        </p>
      </div>

      <ul className="divide-y divide-krishi-mist/80 dark:divide-krishi-dark-border">
        {sorted.map((event) => (
          <SeasonEventRow key={event.id} event={event} />
        ))}
      </ul>

      <div className="border-t border-krishi-mist/80 px-4 py-3 dark:border-krishi-dark-border sm:px-5">
        <Link
          href="/officer/reports"
          className="text-xs font-semibold text-krishi-soil hover:underline dark:text-krishi-sun"
        >
          {t("officer.overviewSeasonLink")}
        </Link>
      </div>
    </section>
  );
}

function SeasonEventRow({ event }: { event: SeasonCalendarEvent }) {
  const { t, lang } = useLanguage();
  const status = getSeasonEventStatus(event);
  const Icon = TYPE_ICON[event.type];
  const title = lang === "bn" ? event.titleBn : event.titleEn;
  const desc = lang === "bn" ? event.descBn : event.descEn;

  return (
    <li
      className={cn(
        "flex gap-3 px-4 py-4 sm:px-5",
        status === "active" && "bg-krishi-sprout/5 dark:bg-krishi-leaf/5"
      )}
    >
      <div
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
          status === "active"
            ? "bg-krishi-leaf/15 text-krishi-canopy dark:text-krishi-sprout"
            : "bg-krishi-mist/50 text-krishi-ink/50 dark:bg-krishi-dark-border dark:text-krishi-dark-text/50"
        )}
      >
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="text-[10px]">
            {t(TYPE_LABEL[event.type])}
          </Badge>
          <Badge variant={STATUS_VARIANT[status]} className="text-[10px]">
            {t(STATUS_KEY[status])}
          </Badge>
        </div>
        <p className="mt-1.5 font-semibold text-krishi-ink dark:text-krishi-dark-text">{title}</p>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-krishi-ink/60 dark:text-krishi-dark-text/60">
          {desc}
        </p>
        <p className="mt-2 font-data text-[11px] text-krishi-ink/45 dark:text-krishi-dark-text/45">
          {formatDisplayDate(new Date(event.startDate), lang)} —{" "}
          {formatDisplayDate(new Date(event.endDate), lang)}
        </p>
      </div>
    </li>
  );
}
