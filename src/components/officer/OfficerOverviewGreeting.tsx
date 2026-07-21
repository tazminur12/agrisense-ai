"use client";

import { formatDisplayDate } from "@/lib/format-date";
import { mockOfficerProfile } from "@/components/officer/officer-data";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

function getGreetingKey(hour: number): TranslationKey {
  if (hour < 12) return "officer.overviewGreetingMorning";
  if (hour < 17) return "officer.overviewGreetingAfternoon";
  return "officer.overviewGreetingEvening";
}

export function OfficerOverviewGreeting() {
  const { t, lang } = useLanguage();
  const now = new Date();
  const greetingKey = getGreetingKey(now.getHours());
  const regionName = lang === "bn" ? mockOfficerProfile.regionBn : mockOfficerProfile.regionEn;

  return (
    <section className="rounded-2xl border border-krishi-mist/80 bg-linear-to-r from-krishi-rice via-white to-krishi-sprout/10 px-5 py-5 shadow-sm dark:border-krishi-dark-border dark:from-krishi-dark-surface dark:via-krishi-dark-surface dark:to-krishi-leaf/5 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-krishi-leaf dark:text-krishi-sprout">
        {formatDisplayDate(now, lang)}
      </p>
      <h2 className="mt-1 text-xl font-bold text-krishi-ink dark:text-krishi-dark-text sm:text-2xl">
        {t(greetingKey)}, {mockOfficerProfile.fullName}
      </h2>
      <p className="mt-1 text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
        {t("officer.overviewGreetingSub").replace("{region}", regionName)}
      </p>
    </section>
  );
}
