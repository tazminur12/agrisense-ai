"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Wallet,
  Users,
  Wheat,
  Package,
  ArrowLeft,
  BookOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

const NAV_ITEMS: {
  segment: string;
  labelKey: TranslationKey;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { segment: "", labelKey: "farms.tabOverview", icon: LayoutDashboard },
  { segment: "expenses", labelKey: "farms.tabExpenses", icon: Wallet },
  { segment: "workers", labelKey: "farms.tabWorkers", icon: Users },
  { segment: "harvest", labelKey: "farms.tabHarvest", icon: Wheat },
  { segment: "inventory", labelKey: "farms.tabInventory", icon: Package },
  { segment: "journal", labelKey: "farms.tabJournal", icon: BookOpen },
];

interface FarmDashboardSidebarProps {
  farmId: string;
  onNavigate?: () => void;
  className?: string;
}

export function FarmDashboardSidebar({
  farmId,
  onNavigate,
  className,
}: FarmDashboardSidebarProps) {
  const pathname = usePathname();
  const { t } = useLanguage();
  const base = `/farms/${farmId}`;

  return (
    <nav
      className={cn(
        "flex flex-col gap-1",
        className
      )}
      aria-label={t("farms.farmDashboardNav")}
    >
      <Link
        href="/farms"
        onClick={onNavigate}
        className={cn(
          "mb-2 flex min-h-[44px] items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-krishi-leaf transition-colors",
          "hover:bg-krishi-mist/60 dark:hover:bg-krishi-dark-border/50",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:focus-visible:ring-offset-krishi-dark-bg"
        )}
      >
        <ArrowLeft className="h-4 w-4 shrink-0" />
        {t("farms.backToFarms")}
      </Link>

      {NAV_ITEMS.map(({ segment, labelKey, icon: Icon }) => {
        const href = segment ? `${base}/${segment}` : base;
        const isActive =
          segment === ""
            ? pathname === base
            : pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            key={segment || "overview"}
            href={href}
            onClick={onNavigate}
            className={cn(
              "flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:focus-visible:ring-offset-krishi-dark-bg",
              isActive
                ? "bg-krishi-canopy text-white shadow-sm dark:bg-krishi-leaf"
                : "text-krishi-ink/70 hover:bg-krishi-mist/60 hover:text-krishi-ink dark:text-krishi-dark-text/70 dark:hover:bg-krishi-dark-border dark:hover:text-krishi-dark-text"
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="truncate">{t(labelKey)}</span>
          </Link>
        );
      })}
    </nav>
  );
}
