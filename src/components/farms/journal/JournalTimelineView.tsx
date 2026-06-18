"use client";

import Image from "next/image";
import type { FarmJournalEntry, CropStage } from "@/components/farms/farms-data";
import { CROP_STAGES, CROP_STAGE_DOTS, CROP_STAGE_KEYS } from "@/components/farms/journal/farm-journal-utils";
import { useLanguage } from "@/hooks/useLanguage";
import { formatShortDate } from "@/lib/format-date";
import { cn } from "@/lib/utils";

interface JournalTimelineViewProps {
  entries: FarmJournalEntry[];
  onEntryClick: (entry: FarmJournalEntry) => void;
}

export function JournalTimelineView({
  entries,
  onEntryClick,
}: JournalTimelineViewProps) {
  const { lang, t } = useLanguage();

  const sorted = [...entries].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const milestoneStages: CropStage[] = CROP_STAGES;
  const reachedStages = new Set(sorted.map((e) => e.cropStage));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1">
        {milestoneStages.map((stage, i) => (
          <div key={stage} className="flex min-w-0 flex-1 items-center">
            <div className="flex flex-col items-center gap-1">
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border-2 text-[10px] font-semibold",
                  reachedStages.has(stage)
                    ? "border-krishi-leaf bg-krishi-canopy/10 text-krishi-canopy dark:text-krishi-sprout"
                    : "border-krishi-mist text-krishi-ink/30 dark:border-krishi-dark-border dark:text-krishi-dark-text/30"
                )}
              >
                <span
                  className={cn(
                    "h-2 w-2 rounded-full",
                    reachedStages.has(stage) ? CROP_STAGE_DOTS[stage] : "bg-krishi-mist"
                  )}
                  aria-hidden
                />
              </div>
              <span className="max-w-[4.5rem] truncate text-center text-[10px] font-medium text-krishi-ink/70 dark:text-krishi-dark-text/70 sm:max-w-none sm:text-xs">
                {t(CROP_STAGE_KEYS[stage])}
              </span>
            </div>
            {i < milestoneStages.length - 1 && (
              <div
                aria-hidden
                className={cn(
                  "mx-1 h-0.5 flex-1 rounded-full",
                  reachedStages.has(milestoneStages[i + 1]!)
                    ? "bg-krishi-leaf"
                    : "bg-krishi-mist dark:bg-krishi-dark-border"
                )}
              />
            )}
          </div>
        ))}
      </div>

      <div className="relative overflow-x-auto pb-4">
        <div
          aria-hidden
          className="absolute left-0 right-0 top-1/2 h-0.5 -translate-y-1/2 bg-krishi-leaf/30"
        />
        <div className="relative flex min-w-max gap-4 px-2">
          {sorted.map((entry, index) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => onEntryClick(entry)}
              className={cn(
                "relative flex w-28 shrink-0 flex-col items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 sm:w-32"
              )}
            >
              <div className="relative h-24 w-24 overflow-hidden rounded-xl border-2 border-white shadow-sm dark:border-krishi-dark-surface sm:h-28 sm:w-28">
                <Image
                  src={entry.imageUrl}
                  alt={entry.caption || t("journal.entryPhoto")}
                  fill
                  className="object-cover"
                  sizes="112px"
                />
                <span
                  className={cn(
                    "absolute bottom-1 right-1 h-2.5 w-2.5 rounded-full ring-2 ring-white dark:ring-krishi-dark-surface",
                    CROP_STAGE_DOTS[entry.cropStage]
                  )}
                  aria-hidden
                />
              </div>
              <span className="font-mono text-[10px] text-krishi-ink/60 dark:text-krishi-dark-text/60">
                {formatShortDate(entry.date, lang)}
              </span>
              {index < sorted.length - 1 && (
                <span
                  aria-hidden
                  className="absolute -right-2 top-12 hidden h-2 w-2 rotate-45 border-r border-t border-krishi-leaf sm:block"
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
