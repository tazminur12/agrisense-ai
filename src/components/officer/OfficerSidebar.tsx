"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardCheck,
  MapPinned,
  MessageSquare,
  BarChart3,
  Megaphone,
  CalendarDays,
  User,
  Landmark,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

const NAV_ITEMS: {
  href: string;
  labelKey: TranslationKey;
  icon: React.ComponentType<{ className?: string }>;
  exact?: boolean;
}[] = [
  { href: "/officer", labelKey: "officer.navOverview", icon: LayoutDashboard, exact: true },
  { href: "/officer/verification", labelKey: "officer.navVerification", icon: ClipboardCheck },
  { href: "/officer/region", labelKey: "officer.navRegion", icon: MapPinned },
  { href: "/officer/advisory", labelKey: "officer.navAdvisory", icon: MessageSquare },
  { href: "/officer/reports", labelKey: "officer.navReports", icon: BarChart3 },
  { href: "/officer/announcements", labelKey: "officer.navAnnouncements", icon: Megaphone },
  { href: "/officer/training", labelKey: "officer.navTraining", icon: CalendarDays },
  { href: "/officer/profile", labelKey: "officer.navProfile", icon: User },
];

interface OfficerSidebarProps {
  onNavigate?: () => void;
  className?: string;
}

export function OfficerSidebar({ onNavigate, className }: OfficerSidebarProps) {
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <aside
      className={cn(
        "flex h-full w-64 flex-col border-r border-krishi-mist bg-white dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
        className
      )}
    >
      <div className="flex h-16 items-center gap-2 border-b border-krishi-mist px-6 dark:border-krishi-dark-border">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-krishi-soil text-white">
          <Landmark className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <span className="block truncate text-lg font-semibold text-krishi-soil dark:text-krishi-sun">
            {t("officer.panelTitle")}
          </span>
          <span className="block truncate text-[10px] uppercase tracking-wider text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {t("officer.panelSubtitle")}
          </span>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-4">
        {NAV_ITEMS.map(({ href, labelKey, icon: Icon, exact }) => {
          const isActive = exact
            ? pathname === href
            : pathname === href || pathname.startsWith(`${href}/`);

          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className={cn(
                "flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-soil focus-visible:ring-offset-2 dark:focus-visible:ring-krishi-sun dark:focus-visible:ring-offset-krishi-dark-bg",
                isActive
                  ? "bg-krishi-soil/10 text-krishi-soil dark:bg-krishi-sun/15 dark:text-krishi-sun"
                  : "text-krishi-ink/70 hover:bg-krishi-mist/60 hover:text-krishi-ink dark:text-krishi-dark-text/70 dark:hover:bg-krishi-dark-border dark:hover:text-krishi-dark-text"
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span className="truncate">{t(labelKey)}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-krishi-mist p-4 dark:border-krishi-dark-border">
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="flex min-h-[44px] items-center justify-center rounded-xl border border-krishi-mist text-sm font-medium text-krishi-soil transition-colors hover:border-krishi-soil hover:bg-krishi-soil/5 dark:border-krishi-dark-border dark:text-krishi-sun dark:hover:bg-krishi-sun/10"
        >
          {t("officer.backToApp")}
        </Link>
      </div>
    </aside>
  );
}
