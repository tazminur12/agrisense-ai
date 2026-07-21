"use client";

import Image from "next/image";
import { AlertTriangle, Clock } from "lucide-react";
import type { VerificationCase } from "@/components/officer/officer-data";
import { bilingual } from "@/components/officer/OfficerShared";
import { Badge } from "@/components/ui/badge";
import { formatDisplayDate, formatPercent } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

const SEVERITY_VARIANT = {
  low: "secondary" as const,
  medium: "warning" as const,
  high: "danger" as const,
};

const SEVERITY_KEY = {
  low: "officer.severityLow",
  medium: "officer.severityMedium",
  high: "officer.severityHigh",
} as const;

interface VerificationQueueCardProps {
  item: VerificationCase;
  selected: boolean;
  onSelect: () => void;
}

export function VerificationQueueCard({
  item,
  selected,
  onSelect,
}: VerificationQueueCardProps) {
  const { t, lang } = useLanguage();
  const confidence = item.confidence;
  const isLowConfidence = confidence < 60;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "group flex w-full gap-3 rounded-2xl border p-3.5 text-left transition-all sm:p-4",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-soil focus-visible:ring-offset-2 dark:focus-visible:ring-krishi-sun",
        selected
          ? "border-krishi-soil bg-linear-to-r from-krishi-soil/8 to-krishi-sun/5 shadow-md ring-1 ring-krishi-soil/20 dark:border-krishi-sun dark:from-krishi-sun/10 dark:to-krishi-soil/5 dark:ring-krishi-sun/20"
          : "border-krishi-mist/80 bg-white hover:-translate-y-0.5 hover:border-krishi-soil/30 hover:shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
      )}
    >
      <div className="relative h-[4.5rem] w-[4.5rem] shrink-0 overflow-hidden rounded-xl ring-1 ring-krishi-mist/80 dark:ring-krishi-dark-border">
        <Image src={item.imageUrl} alt="" fill className="object-cover" sizes="72px" />
        {item.urgent ? (
          <span className="absolute left-1 top-1 rounded-md bg-krishi-danger px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
            !
          </span>
        ) : null}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="truncate font-semibold text-krishi-ink dark:text-krishi-dark-text">
            {lang === "bn" ? item.farmerNameBn : item.farmerNameEn}
          </p>
          <Badge variant={SEVERITY_VARIANT[item.severity]} className="shrink-0 text-[10px]">
            {t(SEVERITY_KEY[item.severity])}
          </Badge>
        </div>

        <p className="mt-0.5 truncate text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
          {bilingual(item.diseaseName, lang)}
        </p>

        <div className="mt-2 flex items-center gap-2">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-krishi-mist dark:bg-krishi-dark-border">
            <div
              className={cn(
                "h-full rounded-full transition-all",
                isLowConfidence ? "bg-krishi-danger" : "bg-krishi-sun"
              )}
              style={{ width: `${confidence}%` }}
            />
          </div>
          <span
            className={cn(
              "font-data text-xs font-bold",
              isLowConfidence ? "text-krishi-danger" : "text-krishi-soil dark:text-krishi-sun"
            )}
          >
            {formatPercent(confidence, lang)}
          </span>
        </div>

        <p className="mt-1.5 flex items-center gap-1 text-[11px] text-krishi-ink/45 dark:text-krishi-dark-text/45">
          <Clock className="h-3 w-3" />
          {formatDisplayDate(new Date(item.submittedAt), lang)}
        </p>
      </div>

      {item.urgent && !selected ? (
        <AlertTriangle className="mt-1 h-4 w-4 shrink-0 text-krishi-danger" aria-hidden />
      ) : null}
    </button>
  );
}
