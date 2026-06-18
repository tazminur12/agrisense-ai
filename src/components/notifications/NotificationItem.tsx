"use client";

import { cn } from "@/lib/utils";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";
import {
  getNotificationMessage,
  NOTIFICATION_ICONS,
  type AppNotification,
} from "@/components/notifications/notifications-data";

interface NotificationItemProps {
  notification: AppNotification;
  onClick?: () => void;
  compact?: boolean;
  className?: string;
}

export function NotificationItem({
  notification,
  onClick,
  compact = false,
  className,
}: NotificationItemProps) {
  const { lang } = useLanguage();
  const message = getNotificationMessage(notification, lang);
  const icon = NOTIFICATION_ICONS[notification.type];

  const content = (
    <>
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-krishi-mist/80 text-lg dark:bg-krishi-dark-border"
        aria-hidden
      >
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "text-sm leading-snug text-krishi-ink dark:text-krishi-dark-text",
            !notification.read && "font-medium"
          )}
        >
          {message}
        </p>
        <p className="mt-1 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
          {formatRelativeTime(notification.createdAt, lang)}
        </p>
      </div>
      {!notification.read && (
        <span
          className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-krishi-canopy dark:bg-krishi-sprout"
          aria-hidden
        />
      )}
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "flex w-full gap-3 rounded-xl px-2 py-2.5 text-left transition-colors",
          "hover:bg-krishi-mist/50 dark:hover:bg-krishi-dark-border/50",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:focus-visible:ring-offset-krishi-dark-bg",
          !notification.read && "bg-krishi-canopy/5 dark:bg-krishi-leaf/5",
          compact && "py-2",
          className
        )}
      >
        {content}
      </button>
    );
  }

  return (
    <div
      className={cn(
        "flex gap-3 rounded-xl px-2 py-2.5",
        !notification.read && "bg-krishi-canopy/5 dark:bg-krishi-leaf/5",
        compact && "py-2",
        className
      )}
    >
      {content}
    </div>
  );
}
