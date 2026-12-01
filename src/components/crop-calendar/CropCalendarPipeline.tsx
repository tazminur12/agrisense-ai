"use client";

import { Check, Droplets, Leaf, Sprout, Wheat } from "lucide-react";
import type {
  CropCalendarEvent,
  CropCalendarEventType,
} from "@/components/crop-calendar/crop-calendar-data";
import {
  CROP_CALENDAR_PIPELINE,
  resolveEventStatus,
} from "@/components/crop-calendar/crop-calendar-data";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import type { TranslationKey } from "@/lib/translations";

const PIPELINE_META: Record<
  (typeof CROP_CALENDAR_PIPELINE)[number],
  {
    icon: typeof Sprout;
    labelKey: TranslationKey;
  }
> = {
  seed: { icon: Sprout, labelKey: "cropCalendar.typeSeed" },
  irrigation: { icon: Droplets, labelKey: "cropCalendar.typeIrrigation" },
  fertilizer: { icon: Leaf, labelKey: "cropCalendar.typeFertilizer" },
  harvest: { icon: Wheat, labelKey: "cropCalendar.typeHarvest" },
};

interface CropCalendarPipelineProps {
  events: CropCalendarEvent[];
  farmId?: string;
}

export function CropCalendarPipeline({
  events,
  farmId,
}: CropCalendarPipelineProps) {
  const { t } = useLanguage();
  const scoped = farmId
    ? events.filter((e) => e.farmId === farmId)
    : events;

  return (
    <div className="rounded-2xl border border-krishi-mist/80 bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-5">
      <h2 className="text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
        {t("cropCalendar.pipelineTitle")}
      </h2>
      <p className="mt-1 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
        {t("cropCalendar.pipelineSub")}
      </p>

      <ol className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {CROP_CALENDAR_PIPELINE.map((type, index) => {
          const meta = PIPELINE_META[type];
          const Icon = meta.icon;
          const related = scoped.filter((e) => e.type === type);
          const done = related.some(
            (e) => resolveEventStatus(e) === "done"
          );
          const due = related.some((e) => resolveEventStatus(e) === "due");
          const missed = related.some(
            (e) => resolveEventStatus(e) === "missed"
          );

          return (
            <li key={type} className="relative">
              {index < CROP_CALENDAR_PIPELINE.length - 1 ? (
                <span
                  aria-hidden
                  className="absolute left-[calc(100%+0.25rem)] top-7 hidden h-0.5 w-3 bg-krishi-mist sm:block dark:bg-krishi-dark-border"
                />
              ) : null}
              <div
                className={cn(
                  "rounded-xl border px-3 py-4 text-center",
                  done &&
                    "border-krishi-sprout/50 bg-krishi-sprout/15 dark:border-krishi-leaf/40 dark:bg-krishi-leaf/10",
                  due &&
                    !done &&
                    "border-krishi-sun/50 bg-krishi-sun/10 dark:border-krishi-sun/30",
                  missed &&
                    !done &&
                    "border-[#C44536]/40 bg-[#C44536]/5",
                  !done &&
                    !due &&
                    !missed &&
                    "border-krishi-mist/80 dark:border-krishi-dark-border"
                )}
              >
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
                  {done ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                </div>
                <p className="mt-2 text-xs font-semibold text-krishi-ink dark:text-krishi-dark-text">
                  {t(meta.labelKey)}
                </p>
                <p className="mt-1 font-mono text-[10px] text-krishi-ink/45 dark:text-krishi-dark-text/45">
                  {String(index + 1).padStart(2, "0")}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function eventTypeIcon(type: CropCalendarEventType) {
  if (type === "seed") return Sprout;
  if (type === "irrigation") return Droplets;
  if (type === "fertilizer") return Leaf;
  if (type === "harvest") return Wheat;
  if (type === "spray") return Droplets;
  return Sprout;
}
