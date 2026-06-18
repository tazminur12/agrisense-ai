"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { FarmJournalEntry } from "@/components/farms/farms-data";
import { useLanguage } from "@/hooks/useLanguage";
import { formatShortDate } from "@/lib/format-date";

interface JournalCompareDialogProps {
  entries: [FarmJournalEntry, FarmJournalEntry] | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function JournalCompareDialog({
  entries,
  open,
  onOpenChange,
}: JournalCompareDialogProps) {
  const { lang, t } = useLanguage();
  const [sliderPos, setSliderPos] = useState(50);

  if (!entries) return null;

  const [before, after] =
    new Date(entries[0].date) <= new Date(entries[1].date)
      ? entries
      : [entries[1], entries[0]];

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) setSliderPos(50);
        onOpenChange(next);
      }}
    >
      <DialogContent closeLabel={t("common.cancel")} className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t("journal.compareTitle")}</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 sm:grid-cols-2 sm:hidden">
          <div>
            <p className="mb-1 font-mono text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {formatShortDate(before.date, lang)}
            </p>
            <div className="relative aspect-square overflow-hidden rounded-xl">
              <Image src={before.imageUrl} alt="" fill className="object-cover" />
            </div>
          </div>
          <div>
            <p className="mb-1 font-mono text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {formatShortDate(after.date, lang)}
            </p>
            <div className="relative aspect-square overflow-hidden rounded-xl">
              <Image src={after.imageUrl} alt="" fill className="object-cover" />
            </div>
          </div>
        </div>

        <div className="relative hidden aspect-[4/3] overflow-hidden rounded-xl sm:block">
          <Image src={after.imageUrl} alt="" fill className="object-cover" priority />
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <Image src={before.imageUrl} alt="" fill className="object-cover" priority />
          </div>
          <div
            className="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-white shadow-md"
            style={{ left: `${sliderPos}%` }}
            aria-hidden
          />
          <input
            type="range"
            min={5}
            max={95}
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            className="absolute inset-x-4 bottom-4 z-10 w-[calc(100%-2rem)] accent-krishi-leaf"
            aria-label={t("journal.compareSlider")}
          />
        </div>

        <div className="hidden justify-between font-mono text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60 sm:flex">
          <span>{formatShortDate(before.date, lang)}</span>
          <span>{formatShortDate(after.date, lang)}</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
