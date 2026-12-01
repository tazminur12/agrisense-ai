"use client";

import { useMemo, useState } from "react";
import { CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NotificationItem } from "@/components/notifications/NotificationItem";
import {
  DATE_GROUP_ORDER,
  getDateGroup,
  type NotificationDateGroup,
  type NotificationFilter,
} from "@/components/notifications/notifications-data";
import { useNotifications } from "@/context/NotificationsContext";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

const FILTER_TABS: { value: NotificationFilter; labelKey: TranslationKey }[] = [
  { value: "all", labelKey: "notifications.filterAll" },
  { value: "market", labelKey: "notifications.filterMarket" },
  { value: "fertilizer", labelKey: "notifications.filterFertilizer" },
  { value: "irrigation", labelKey: "notifications.filterIrrigation" },
  { value: "harvest", labelKey: "notifications.filterHarvest" },
  { value: "weather", labelKey: "notifications.filterWeather" },
];

const GROUP_LABELS: Record<NotificationDateGroup, TranslationKey> = {
  today: "notifications.groupToday",
  yesterday: "notifications.groupYesterday",
  thisWeek: "notifications.groupThisWeek",
};

export function NotificationsPageContent() {
  const { t } = useLanguage();
  const { getFiltered, markAsRead, markAllAsRead, unreadCount } =
    useNotifications();
  const [filter, setFilter] = useState<NotificationFilter>("all");

  const filtered = getFiltered(filter);

  const grouped = useMemo(() => {
    const map = new Map<NotificationDateGroup, typeof filtered>();

    for (const group of DATE_GROUP_ORDER) {
      map.set(group, []);
    }

    for (const notification of filtered) {
      const group = getDateGroup(notification.createdAt);
      if (group === "earlier") continue;
      map.get(group)?.push(notification);
    }

    return DATE_GROUP_ORDER.filter((g) => (map.get(g)?.length ?? 0) > 0).map(
      (group) => ({
        group,
        items: map.get(group) ?? [],
      })
    );
  }, [filtered]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
            {t("notifications.title")}
          </h1>
          <p className="mt-2 text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {t("pages.notificationsDesc")}
          </p>
        </div>

        {unreadCount > 0 && (
          <Button
            variant="outline"
            className="shrink-0 gap-2"
            onClick={markAllAsRead}
          >
            <CheckCheck className="h-4 w-4" />
            {t("notifications.markAllRead")}
          </Button>
        )}
      </div>

      <Tabs
        value={filter}
        onValueChange={(v) => setFilter(v as NotificationFilter)}
      >
        <TabsList className="h-auto w-full justify-start overflow-x-auto flex-nowrap">
          {FILTER_TABS.map(({ value, labelKey }) => (
            <TabsTrigger key={value} value={value} className="shrink-0">
              {t(labelKey)}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {grouped.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-krishi-mist py-16 dark:border-krishi-dark-border">
          <p className="text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {t("notifications.empty")}
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {grouped.map(({ group, items }) => (
            <section key={group}>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-krishi-ink/50 dark:text-krishi-dark-text/50">
                {t(GROUP_LABELS[group])}
              </h2>
              <div className="divide-y divide-krishi-mist rounded-xl border border-krishi-mist bg-white dark:divide-krishi-dark-border dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
                {items.map((notification) => (
                  <NotificationItem
                    key={notification.id}
                    notification={notification}
                    onClick={() => markAsRead(notification.id)}
                    className="px-3"
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
