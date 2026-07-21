"use client";

import Link from "next/link";
import {
  ClipboardCheck,
  MapPinned,
  Megaphone,
  MessageSquare,
  Plus,
  UserPlus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

const QUICK_ACTIONS: {
  href: string;
  labelKey: TranslationKey;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
}[] = [
  {
    href: "/officer/verification",
    labelKey: "officer.overviewQuickVerify",
    icon: ClipboardCheck,
    accent: "from-krishi-danger/15 to-krishi-danger/5 text-krishi-danger dark:from-krishi-danger/20",
  },
  {
    href: "/officer/advisory",
    labelKey: "officer.overviewQuickAdvisory",
    icon: MessageSquare,
    accent: "from-krishi-soil/15 to-krishi-soil/5 text-krishi-soil dark:from-krishi-sun/20 dark:text-krishi-sun",
  },
  {
    href: "/officer/announcements/create",
    labelKey: "officer.overviewQuickAnnounce",
    icon: Megaphone,
    accent: "from-krishi-sun/20 to-krishi-sun/5 text-krishi-soil dark:text-krishi-sun",
  },
  {
    href: "/officer/training/create",
    labelKey: "officer.overviewQuickTraining",
    icon: Plus,
    accent: "from-krishi-leaf/15 to-krishi-sprout/10 text-krishi-canopy dark:text-krishi-sprout",
  },
  {
    href: "/officer/region/add",
    labelKey: "officer.overviewQuickFarmer",
    icon: UserPlus,
    accent: "from-krishi-canopy/15 to-krishi-leaf/5 text-krishi-canopy dark:text-krishi-sprout",
  },
  {
    href: "/officer/region",
    labelKey: "officer.overviewQuickRegion",
    icon: MapPinned,
    accent: "from-krishi-mist to-krishi-rice/80 text-krishi-ink/70 dark:from-krishi-dark-border dark:to-krishi-dark-bg/50 dark:text-krishi-dark-text/70",
  },
];

export function OfficerQuickActions() {
  const { t } = useLanguage();

  return (
    <section className="rounded-2xl border border-krishi-mist/80 bg-white p-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-5">
      <div className="mb-4">
        <h2 className="text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">
          {t("officer.overviewQuickActions")}
        </h2>
        <p className="mt-0.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
          {t("officer.overviewQuickActionsSub")}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {QUICK_ACTIONS.map(({ href, labelKey, icon: Icon, accent }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "group flex min-h-[88px] flex-col items-start justify-between rounded-xl border border-krishi-mist/80 bg-linear-to-br p-3.5 transition-all",
              "hover:-translate-y-0.5 hover:border-krishi-soil/25 hover:shadow-md",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-soil focus-visible:ring-offset-2 dark:border-krishi-dark-border dark:focus-visible:ring-krishi-sun",
              accent
            )}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/70 shadow-sm dark:bg-krishi-dark-surface/80">
              <Icon className="h-4 w-4" />
            </span>
            <span className="text-left text-xs font-bold leading-snug text-krishi-ink dark:text-krishi-dark-text">
              {t(labelKey)}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
