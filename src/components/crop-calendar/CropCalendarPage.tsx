"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  Check,
  SkipForward,
  Wheat,
} from "lucide-react";
import { toast } from "sonner";
import {
  applyOverrides,
  getCalendarFarms,
  initialCropCalendarEvents,
  loadCalendarOverrides,
  resolveEventStatus,
  saveCalendarOverrides,
  sortCalendarEvents,
  withResolvedStatuses,
  type CropCalendarEvent,
  type CropCalendarEventStatus,
  type CropCalendarEventType,
} from "@/components/crop-calendar/crop-calendar-data";
import {
  CropCalendarPipeline,
  eventTypeIcon,
} from "@/components/crop-calendar/CropCalendarPipeline";
import { CropPlanningEmptyIllustration } from "@/components/illustrations/CropPlanningEmptyIllustration";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNotifications } from "@/context/NotificationsContext";
import { useLanguage } from "@/hooks/useLanguage";
import { evaluateCropCalendarReminders } from "@/lib/crop-calendar/reminders";
import { formatDisplayDate, formatNumber } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import type { TranslationKey } from "@/lib/translations";

const TYPE_LABEL: Record<CropCalendarEventType, TranslationKey> = {
  seed: "cropCalendar.typeSeed",
  irrigation: "cropCalendar.typeIrrigation",
  fertilizer: "cropCalendar.typeFertilizer",
  harvest: "cropCalendar.typeHarvest",
  spray: "cropCalendar.typeSpray",
  other: "cropCalendar.typeOther",
};

const STATUS_LABEL: Record<CropCalendarEventStatus, TranslationKey> = {
  upcoming: "cropCalendar.statusUpcoming",
  due: "cropCalendar.statusDue",
  done: "cropCalendar.statusDone",
  skipped: "cropCalendar.statusSkipped",
  missed: "cropCalendar.statusMissed",
};

export function CropCalendarPage() {
  const { lang, t } = useLanguage();
  const { addNotification } = useNotifications();
  const [overrides, setOverrides] = useState<
    Record<string, Partial<Pick<CropCalendarEvent, "status" | "completedAt">>>
  >({});
  const [farmFilter, setFarmFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState<"all" | CropCalendarEventType>(
    "all"
  );
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setOverrides(loadCalendarOverrides());
    setReady(true);
  }, []);

  const events = useMemo(() => {
    const merged = applyOverrides(initialCropCalendarEvents, overrides);
    return withResolvedStatuses(merged);
  }, [overrides]);

  useEffect(() => {
    if (!ready) return;
    const reminders = evaluateCropCalendarReminders(events);
    for (const reminder of reminders) {
      const type = reminder.event.notificationType;
      if (!type) continue;
      addNotification({
        type,
        messageBn: reminder.messageBn,
        messageEn: reminder.messageEn,
      });
      toast.message(t("cropCalendar.reminderToastTitle"), {
        description:
          lang === "bn" ? reminder.messageBn : reminder.messageEn,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- fire once when calendar ready
  }, [ready]);

  const farms = useMemo(() => getCalendarFarms(events), [events]);

  const filtered = useMemo(() => {
    let rows = events;
    if (farmFilter !== "all") {
      rows = rows.filter((e) => e.farmId === farmFilter);
    }
    if (typeFilter !== "all") {
      rows = rows.filter((e) => e.type === typeFilter);
    }
    return sortCalendarEvents(rows);
  }, [events, farmFilter, typeFilter]);

  const dueCount = events.filter((e) => resolveEventStatus(e) === "due").length;
  const upcomingCount = events.filter(
    (e) => resolveEventStatus(e) === "upcoming"
  ).length;
  const doneCount = events.filter((e) => resolveEventStatus(e) === "done")
    .length;

  const patchEvent = (
    id: string,
    status: Extract<CropCalendarEventStatus, "done" | "skipped">
  ) => {
    const next = {
      ...overrides,
      [id]: {
        status,
        completedAt:
          status === "done" ? new Date().toISOString().slice(0, 10) : null,
      },
    };
    setOverrides(next);
    saveCalendarOverrides(next);
    toast.success(
      status === "done"
        ? t("cropCalendar.markedDone")
        : t("cropCalendar.markedSkipped")
    );
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
            <CalendarDays className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text md:text-3xl">
              {t("pages.cropCalendar")}
            </h1>
            <p className="mt-1 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
              {t("pages.cropCalendarDesc")}
            </p>
          </div>
        </div>
        <Button asChild variant="outline" className="h-11 min-h-11">
          <Link href="/crop-planning">
            <Wheat className="h-4 w-4" />
            {t("cropCalendar.linkPlanning")}
          </Link>
        </Button>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard
          label={t("cropCalendar.statDue")}
          value={formatNumber(dueCount, lang)}
          alert={dueCount > 0}
        />
        <StatCard
          label={t("cropCalendar.statUpcoming")}
          value={formatNumber(upcomingCount, lang)}
        />
        <StatCard
          label={t("cropCalendar.statDone")}
          value={formatNumber(doneCount, lang)}
        />
      </div>

      <CropCalendarPipeline
        events={events}
        farmId={farmFilter === "all" ? undefined : farmFilter}
      />

      <div className="flex flex-col gap-3 rounded-2xl border border-krishi-mist/80 bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:flex-row sm:items-end">
        <div className="space-y-1.5 sm:min-w-[200px]">
          <Label>{t("cropCalendar.filterFarm")}</Label>
          <Select value={farmFilter} onValueChange={setFarmFilter}>
            <SelectTrigger className="h-11">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("cropCalendar.filterAllFarms")}</SelectItem>
              {farms.map((farm) => (
                <SelectItem key={farm.id} value={farm.id}>
                  {lang === "bn" ? farm.nameBn : farm.nameEn}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5 sm:min-w-[200px]">
          <Label>{t("cropCalendar.filterType")}</Label>
          <Select
            value={typeFilter}
            onValueChange={(v) =>
              setTypeFilter(v as "all" | CropCalendarEventType)
            }
          >
            <SelectTrigger className="h-11">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("cropCalendar.filterAllTypes")}</SelectItem>
              <SelectItem value="seed">{t("cropCalendar.typeSeed")}</SelectItem>
              <SelectItem value="irrigation">
                {t("cropCalendar.typeIrrigation")}
              </SelectItem>
              <SelectItem value="fertilizer">
                {t("cropCalendar.typeFertilizer")}
              </SelectItem>
              <SelectItem value="harvest">
                {t("cropCalendar.typeHarvest")}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-krishi-mist px-4 py-12 text-center dark:border-krishi-dark-border">
          <CropPlanningEmptyIllustration className="h-24 w-28 text-krishi-leaf" />
          <p className="mt-4 text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
            {t("cropCalendar.emptyTitle")}
          </p>
          <p className="mt-1 max-w-sm text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {t("cropCalendar.emptyDesc")}
          </p>
          <Button asChild className="mt-4 h-11 min-h-11">
            <Link href="/crop-planning">{t("cropCalendar.linkPlanning")}</Link>
          </Button>
        </div>
      ) : (
        <ul className="space-y-3">
          {filtered.map((event) => {
            const status = resolveEventStatus(event);
            const Icon = eventTypeIcon(event.type);
            const title = lang === "bn" ? event.titleBn : event.titleEn;
            const desc = lang === "bn" ? event.descBn : event.descEn;
            const farm = lang === "bn" ? event.farmNameBn : event.farmNameEn;
            const crop = lang === "bn" ? event.cropBn : event.cropEn;
            const actionable = status === "due" || status === "missed" || status === "upcoming";

            return (
              <li
                key={event.id}
                className={cn(
                  "rounded-2xl border bg-white p-4 dark:bg-krishi-dark-surface sm:p-5",
                  status === "due" &&
                    "border-krishi-sun/50 dark:border-krishi-sun/30",
                  status === "missed" && "border-[#C44536]/35",
                  status !== "due" &&
                    status !== "missed" &&
                    "border-krishi-mist/80 dark:border-krishi-dark-border"
                )}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex min-w-0 gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                          {title}
                        </h3>
                        <Badge variant="outline">{t(TYPE_LABEL[event.type])}</Badge>
                        <Badge
                          variant={
                            status === "due" || status === "missed"
                              ? "warning"
                              : "secondary"
                          }
                        >
                          {t(STATUS_LABEL[status])}
                        </Badge>
                      </div>
                      <p className="mt-1 text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
                        {farm} · {crop}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
                        {desc}
                      </p>
                      <p className="mt-2 font-mono text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                        {t("cropCalendar.dueOn")}:{" "}
                        {formatDisplayDate(new Date(event.dueDate), lang)}
                      </p>
                    </div>
                  </div>

                  {actionable ? (
                    <div className="flex shrink-0 gap-2">
                      <Button
                        type="button"
                        className="h-11 min-h-11"
                        onClick={() => patchEvent(event.id, "done")}
                      >
                        <Check className="h-4 w-4" />
                        {t("cropCalendar.markDone")}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        className="h-11 min-h-11"
                        onClick={() => patchEvent(event.id, "skipped")}
                      >
                        <SkipForward className="h-4 w-4" />
                        {t("cropCalendar.skip")}
                      </Button>
                    </div>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  alert,
}: {
  label: string;
  value: string;
  alert?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border bg-white p-4 dark:bg-krishi-dark-surface",
        alert
          ? "border-krishi-sun/40 dark:border-krishi-sun/25"
          : "border-krishi-mist/80 dark:border-krishi-dark-border"
      )}
    >
      <p className="text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
        {label}
      </p>
      <p
        className={cn(
          "mt-1 font-mono text-2xl font-semibold",
          alert
            ? "text-krishi-sun"
            : "text-krishi-canopy dark:text-krishi-sprout"
        )}
      >
        {value}
      </p>
    </div>
  );
}
