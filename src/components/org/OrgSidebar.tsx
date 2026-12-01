"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Building2,
  LayoutDashboard,
  Sprout,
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
  { href: "/org", labelKey: "org.navOverview", icon: LayoutDashboard, exact: true },
  { href: "/org/farms", labelKey: "org.navFarms", icon: Sprout },
  { href: "/org/reports", labelKey: "org.navReports", icon: BarChart3 },
];

interface OrgSidebarProps {
  onNavigate?: () => void;
  className?: string;
}

export function OrgSidebar({ onNavigate, className }: OrgSidebarProps) {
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
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-krishi-canopy text-white">
          <Building2 className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <span className="block truncate text-lg font-semibold text-krishi-canopy dark:text-krishi-sprout">
            {t("org.panelTitle")}
          </span>
          <span className="block truncate text-[10px] uppercase tracking-wider text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {t("org.panelSubtitle")}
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
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
                isActive
                  ? "bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
                  : "text-krishi-ink/70 hover:bg-krishi-mist/60 hover:text-krishi-ink dark:text-krishi-dark-text/70 dark:hover:bg-krishi-dark-border"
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
          className="flex min-h-[44px] items-center justify-center rounded-xl border border-krishi-mist text-sm font-medium text-krishi-canopy transition-colors hover:border-krishi-leaf hover:bg-krishi-canopy/5 dark:border-krishi-dark-border dark:text-krishi-sprout"
        >
          {t("org.backToApp")}
        </Link>
      </div>
    </aside>
  );
}
