"use client";

import Link from "next/link";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { NotificationItem } from "@/components/notifications/NotificationItem";
import { useNotifications } from "@/context/NotificationsContext";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";

export function NotificationBell() {
  const { t, lang } = useLanguage();
  const { unreadCount, getRecent, markAsRead } = useNotifications();
  const recent = getRecent(5);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label={t("notifications.openBell")}
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C44536] px-1 text-[10px] font-semibold text-white">
              {unreadCount > 9
                ? "9+"
                : formatNumber(unreadCount, lang)}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="border-b border-krishi-mist px-4 py-3 dark:border-krishi-dark-border">
          <h2 className="text-sm font-semibold text-krishi-canopy dark:text-krishi-sprout">
            {t("notifications.title")}
          </h2>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {recent.length === 0 ? (
            <p className="px-2 py-6 text-center text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
              {t("notifications.empty")}
            </p>
          ) : (
            recent.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                compact
                onClick={() => markAsRead(notification.id)}
              />
            ))
          )}
        </div>

        <div className="border-t border-krishi-mist p-2 dark:border-krishi-dark-border">
          <Link
            href="/notifications"
            className="flex min-h-[44px] items-center justify-center rounded-lg text-sm font-medium text-krishi-leaf transition-colors hover:bg-krishi-mist/50 hover:text-krishi-canopy dark:hover:bg-krishi-dark-border/50 dark:hover:text-krishi-sprout"
          >
            {t("notifications.viewAll")}
          </Link>
        </div>
      </PopoverContent>
    </Popover>
  );
}
