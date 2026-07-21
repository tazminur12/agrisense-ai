"use client";

import { Sparkles } from "lucide-react";
import { officerDailyBrief } from "@/components/officer/officer-data";
import { formatDisplayDate } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";

export function OfficerDailyBrief() {
  const { t, lang } = useLanguage();
  const brief = officerDailyBrief;
  const summary = lang === "bn" ? brief.summaryBn : brief.summaryEn;
  const highlights = lang === "bn" ? brief.highlightsBn : brief.highlightsEn;

  return (
    <section className="overflow-hidden rounded-2xl border border-krishi-canopy/20 bg-linear-to-br from-krishi-canopy/8 via-white to-krishi-sun/8 shadow-sm dark:border-krishi-leaf/20 dark:from-krishi-canopy/15 dark:via-krishi-dark-surface dark:to-krishi-sun/5">
      <div className="border-b border-krishi-mist/80 px-4 py-4 dark:border-krishi-dark-border sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-canopy/15 text-krishi-canopy dark:bg-krishi-sun/15 dark:text-krishi-sun">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">
              {t("officer.overviewDailyBriefTitle")}
            </h2>
            <p className="text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
              {t("officer.overviewDailyBriefSub")} ·{" "}
              {formatDisplayDate(new Date(brief.generatedAt), lang)}
            </p>
          </div>
          <span className="ml-auto inline-flex rounded-full border border-krishi-canopy/25 bg-krishi-canopy/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-krishi-canopy dark:border-krishi-sun/30 dark:bg-krishi-sun/10 dark:text-krishi-sun">
            {t("officer.overviewDailyBriefBadge")}
          </span>
        </div>
      </div>

      <div className="space-y-4 px-4 py-5 sm:px-6 sm:py-6">
        <p className="text-base leading-relaxed text-krishi-ink/90 dark:text-krishi-dark-text/90">
          {summary}
        </p>
        <ul className="space-y-2">
          {highlights.map((item) => (
            <li
              key={item}
              className="flex gap-2.5 rounded-xl border border-krishi-mist/80 bg-white/70 px-3.5 py-2.5 text-sm leading-snug text-krishi-ink/80 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40 dark:text-krishi-dark-text/80"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-krishi-leaf" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
