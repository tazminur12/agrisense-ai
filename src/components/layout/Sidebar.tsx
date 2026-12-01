"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  CalendarDays,
  CloudSun,
  LayoutDashboard,
  Leaf,
  MessageSquare,
  Microscope,
  Settings,
  Sprout,
  Store,
  Truck,
  User,
  Wheat,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

const navItems: {
  href: string;
  labelKey: TranslationKey;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { href: "/dashboard", labelKey: "nav.dashboard", icon: LayoutDashboard },
  { href: "/farms", labelKey: "nav.farms", icon: Sprout },
  {
    href: "/disease-detection",
    labelKey: "nav.diseaseDetection",
    icon: Microscope,
  },
  { href: "/weather", labelKey: "nav.weather", icon: CloudSun },
  { href: "/crop-planning", labelKey: "nav.cropPlanning", icon: Wheat },
  { href: "/crop-calendar", labelKey: "nav.cropCalendar", icon: CalendarDays },
  { href: "/marketplace/manage", labelKey: "nav.marketplace", icon: Store },
  { href: "/delivery-payment", labelKey: "nav.deliveryPayment", icon: Truck },
  { href: "/ai-assistant", labelKey: "nav.aiAssistant", icon: Bot },
  { href: "/advice", labelKey: "nav.advice", icon: MessageSquare },
  { href: "/profile", labelKey: "nav.profile", icon: User },
  { href: "/settings", labelKey: "nav.settings", icon: Settings },
];

interface SidebarProps {
  onNavigate?: () => void;
  className?: string;
}

export function Sidebar({ onNavigate, className }: SidebarProps) {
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
          <Leaf className="h-5 w-5" />
        </div>
        <span className="text-lg font-semibold text-krishi-canopy dark:text-krishi-sprout">
          {t("brand.name")}
        </span>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {navItems.map(({ href, labelKey, icon: Icon }) => {
          const isActive =
            pathname === href || pathname.startsWith(`${href}/`);

          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className={cn(
                "flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:focus-visible:ring-offset-krishi-dark-bg",
                isActive
                  ? "bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
                  : "text-krishi-ink/70 hover:bg-krishi-mist/60 hover:text-krishi-ink dark:text-krishi-dark-text/70 dark:hover:bg-krishi-dark-border dark:hover:text-krishi-dark-text"
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {t(labelKey)}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
