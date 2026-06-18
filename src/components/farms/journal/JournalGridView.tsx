"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import type { FarmJournalEntry } from "@/components/farms/farms-data";
import { CropStageBadge } from "@/components/farms/journal/CropStageBadge";
import { groupEntriesByMonth } from "@/components/farms/journal/farm-journal-utils";
import { useLanguage } from "@/hooks/useLanguage";
import { formatShortDate } from "@/lib/format-date";
import { cn } from "@/lib/utils";

interface JournalGridViewProps {
  entries: FarmJournalEntry[];
  compareMode?: boolean;
  compareSelection?: string[];
  onEntryClick: (entry: FarmJournalEntry) => void;
  onCompareSelect?: (entryId: string) => void;
}

export function JournalGridView({
  entries,
  compareMode,
  compareSelection = [],
  onEntryClick,
  onCompareSelect,
}: JournalGridViewProps) {
  const { lang, t } = useLanguage();
  const groups = groupEntriesByMonth(entries, lang);

  return (
    <div className="space-y-8">
      {groups.map((group) => (
        <section key={group.monthKey} aria-label={group.label}>
          <h3 className="mb-3 text-sm font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {group.label}
          </h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
            {group.entries.map((entry) => {
              const isSelected = compareSelection.includes(entry.id);

              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => {
                    if (compareMode && onCompareSelect) {
                      onCompareSelect(entry.id);
                    } else {
                      onEntryClick(entry);
                    }
                  }}
                  className={cn(
                    "group relative aspect-square overflow-hidden rounded-xl border border-krishi-mist bg-krishi-mist/30 text-left transition-all",
                    "hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
                    "dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
                    isSelected && "ring-2 ring-krishi-leaf"
                  )}
                >
                  <Image
                    src={entry.imageUrl}
                    alt={entry.caption || t("journal.entryPhoto")}
                    fill
                    className="object-cover transition-transform group-hover:scale-105 motion-reduce:group-hover:scale-100"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-krishi-ink/70 to-transparent p-2 pt-8">
                    <p className="font-mono text-[10px] text-white/90 sm:text-xs">
                      {formatShortDate(entry.date, lang)}
                    </p>
                  </div>
                  <div className="absolute left-2 top-2">
                    <CropStageBadge stage={entry.cropStage} showDot className="text-[10px]" />
                  </div>
                  {compareMode && isSelected && (
                    <div className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-krishi-leaf text-white">
                      <Check className="h-3.5 w-3.5" aria-hidden />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
