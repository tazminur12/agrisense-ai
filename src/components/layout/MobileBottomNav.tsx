"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  Bot,
  CalendarDays,
  Camera,
  CloudSun,
  Home,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  ShoppingBag,
  Sprout,
  Truck,
  User,
  Wheat,
} from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useNotifications } from "@/context/NotificationsContext";
import { useLanguage } from "@/hooks/useLanguage";
import { logoutSession } from "@/lib/auth/logout";
import type { TranslationKey } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const primaryTabs: {
  id: string;
  href: string;
  labelKey: TranslationKey;
  icon: React.ComponentType<{ className?: string }>;
  match: (pathname: string) => boolean;
  fab?: boolean;
}[] = [
  {
    id: "home",
    href: "/dashboard",
    labelKey: "mobileNav.home",
    icon: Home,
    match: (p) => p === "/dashboard",
  },
  {
    id: "farms",
    href: "/farms",
    labelKey: "mobileNav.farms",
    icon: Sprout,
    match: (p) => p === "/farms" || p.startsWith("/farms/"),
  },
  {
    id: "detect",
    href: "/disease-detection",
    labelKey: "mobileNav.detect",
    icon: Camera,
    match: (p) => p === "/disease-detection" || p.startsWith("/disease-detection/"),
    fab: true,
  },
  {
    id: "market",
    href: "/marketplace/manage",
    labelKey: "mobileNav.market",
    icon: ShoppingBag,
    match: (p) =>
      p === "/marketplace/manage" ||
      p.startsWith("/marketplace/manage/") ||
      p === "/marketplace" ||
      p.startsWith("/marketplace/"),
  },
  {
    id: "more",
    href: "#more",
    labelKey: "mobileNav.more",
    icon: Menu,
    match: () => false,
  },
];

const moreItems: {
  href: string;
  labelKey: TranslationKey;
  icon: React.ComponentType<{ className?: string }>;
  match: (pathname: string) => boolean;
}[] = [
  {
    href: "/weather",
    labelKey: "nav.weather",
    icon: CloudSun,
    match: (p) => p === "/weather" || p.startsWith("/weather/"),
  },
  {
    href: "/ai-assistant",
    labelKey: "nav.aiAssistant",
    icon: Bot,
    match: (p) => p === "/ai-assistant" || p.startsWith("/ai-assistant/"),
  },
  {
    href: "/advice",
    labelKey: "nav.advice",
    icon: MessageSquare,
    match: (p) => p === "/advice" || p.startsWith("/advice/"),
  },
  {
    href: "/crop-planning",
    labelKey: "nav.cropPlanning",
    icon: Wheat,
    match: (p) => p === "/crop-planning" || p.startsWith("/crop-planning/"),
  },
  {
    href: "/crop-calendar",
    labelKey: "nav.cropCalendar",
    icon: CalendarDays,
    match: (p) => p === "/crop-calendar" || p.startsWith("/crop-calendar/"),
  },
  {
    href: "/delivery-payment",
    labelKey: "nav.deliveryPayment",
    icon: Truck,
    match: (p) =>
      p === "/delivery-payment" || p.startsWith("/delivery-payment/"),
  },
  {
    href: "/notifications",
    labelKey: "mobileNav.notifications",
    icon: Bell,
    match: (p) => p === "/notifications" || p.startsWith("/notifications/"),
  },
  {
    href: "/profile",
    labelKey: "nav.profile",
    icon: User,
    match: (p) => p === "/profile" || p.startsWith("/profile/"),
  },
  {
    href: "/settings",
    labelKey: "nav.settings",
    icon: Settings,
    match: (p) => p === "/settings" || p.startsWith("/settings/"),
  },
];

function isMoreSectionActive(pathname: string) {
  return moreItems.some((item) => item.match(pathname));
}

interface NavTabProps {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  isActive: boolean;
  showBadge?: boolean;
  fab?: boolean;
  onClick?: () => void;
}

function NavTab({
  href,
  label,
  icon: Icon,
  isActive,
  showBadge,
  fab,
  onClick,
}: NavTabProps) {
  const content = (
    <>
      <div
        className={cn(
          "relative flex items-center justify-center transition-transform motion-safe:active:scale-90",
          fab
            ? cn(
                "-mt-5 h-14 w-14 rounded-full text-white shadow-lg ring-4 ring-krishi-rice dark:ring-krishi-dark-bg",
                isActive
                  ? "bg-krishi-sun shadow-krishi-sun/30"
                  : "bg-krishi-leaf shadow-krishi-leaf/30"
              )
            : cn(
                "h-8 w-8 rounded-full",
                isActive && "bg-krishi-leaf/15 dark:bg-krishi-leaf/20"
              )
        )}
      >
        <Icon
          className={cn(
            fab ? "h-6 w-6" : "h-5 w-5",
            isActive && !fab
              ? "text-krishi-leaf"
              : fab
                ? "text-white"
                : "text-krishi-ink/55 dark:text-krishi-dark-text/55"
          )}
          aria-hidden
        />
        {showBadge && !fab && (
          <span
            className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-krishi-danger ring-2 ring-krishi-rice dark:ring-krishi-dark-bg"
            aria-hidden
          />
        )}
        {isActive && !fab && (
          <span
            className="absolute -bottom-1 h-1 w-1 rounded-full bg-krishi-leaf"
            aria-hidden
          />
        )}
      </div>
      <span
        className={cn(
          "mt-0.5 max-w-[4.5rem] truncate text-[10px] font-medium leading-tight",
          isActive
            ? "text-krishi-leaf"
            : "text-krishi-ink/55 dark:text-krishi-dark-text/55",
          fab && "mt-1"
        )}
      >
        {label}
      </span>
    </>
  );

  const className = cn(
    "flex min-h-[44px] min-w-0 flex-1 flex-col items-center justify-end px-1 pb-1 pt-2",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 focus-visible:ring-offset-krishi-rice dark:focus-visible:ring-offset-krishi-dark-bg",
    "transition-colors motion-safe:active:scale-[0.97]"
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={className}
        aria-current={isActive ? "page" : undefined}
      >
        {content}
      </button>
    );
  }

  return (
    <Link href={href} className={className} aria-current={isActive ? "page" : undefined}>
      {content}
    </Link>
  );
}

export function MobileBottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useLanguage();
  const { unreadCount } = useNotifications();
  const [moreOpen, setMoreOpen] = useState(false);

  const moreActive = isMoreSectionActive(pathname);
  const hasUnread = unreadCount > 0;

  const handleLogout = async () => {
    setMoreOpen(false);
    await logoutSession();
    toast.success(t("mobileNav.logoutSuccess"));
    router.push("/login");
  };

  return (
    <>
      <nav
        className="fixed inset-x-0 bottom-0 z-50 border-t border-krishi-mist bg-krishi-rice/95 backdrop-blur-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface/95 md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
        aria-label={t("mobileNav.ariaLabel")}
      >
        <div className="mx-auto flex max-w-lg items-end justify-between px-1">
          {primaryTabs.map((tab) => {
            const isActive = tab.id === "more" ? moreActive : tab.match(pathname);

            if (tab.id === "more") {
              return (
                <NavTab
                  key={tab.id}
                  href={tab.href}
                  label={t(tab.labelKey)}
                  icon={tab.icon}
                  isActive={isActive}
                  showBadge={hasUnread}
                  onClick={() => setMoreOpen(true)}
                />
              );
            }

            return (
              <NavTab
                key={tab.id}
                href={tab.href}
                label={t(tab.labelKey)}
                icon={tab.icon}
                isActive={isActive}
                fab={tab.fab}
              />
            );
          })}
        </div>
      </nav>

      <Sheet open={moreOpen} onOpenChange={setMoreOpen}>
        <SheetContent
          side="bottom"
          className="px-4 pt-4"
          closeLabel={t("common.closeMenu")}
        >
          <SheetHeader className="pb-2 text-left">
            <SheetTitle>{t("mobileNav.moreTitle")}</SheetTitle>
          </SheetHeader>

          <div className="grid grid-cols-3 gap-2 pb-2 sm:grid-cols-4">
            {moreItems.map(({ href, labelKey, icon: Icon, match }) => {
              const isActive = match(pathname);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMoreOpen(false)}
                  className={cn(
                    "flex min-h-[72px] flex-col items-center justify-center gap-2 rounded-xl border p-3 text-center transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf",
                    isActive
                      ? "border-krishi-leaf bg-krishi-leaf/10 text-krishi-leaf"
                      : "border-krishi-mist bg-white hover:bg-krishi-mist/40 dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:hover:bg-krishi-dark-border/50"
                  )}
                >
                  <Icon className="h-5 w-5 shrink-0" aria-hidden />
                  <span className="text-xs font-medium leading-tight">
                    {t(labelKey)}
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-2 border-t border-krishi-mist pt-3 dark:border-krishi-dark-border">
            <button
              type="button"
              onClick={handleLogout}
              className={cn(
                "flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-medium",
                "text-krishi-danger/80 hover:bg-krishi-danger/10",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf"
              )}
            >
              <LogOut className="h-4 w-4" aria-hidden />
              {t("common.logout")}
            </button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

/** Bottom padding for main content above the fixed nav on mobile */
export const MOBILE_BOTTOM_NAV_PADDING =
  "pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] md:pb-0";
