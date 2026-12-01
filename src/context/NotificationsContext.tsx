"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  initialNotifications,
  type AppNotification,
  type NotificationFilter,
  type NotificationType,
} from "@/components/notifications/notifications-data";
import { registerPriceAlertNotifier } from "@/context/PriceAlertsContext";

interface NotificationsContextValue {
  notifications: AppNotification[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  addNotification: (input: {
    type: NotificationType;
    messageBn: string;
    messageEn: string;
  }) => void;
  getRecent: (limit?: number) => AppNotification[];
  getFiltered: (filter: NotificationFilter) => AppNotification[];
}

const NotificationsContext =
  createContext<NotificationsContextValue | null>(null);

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] =
    useState<AppNotification[]>(initialNotifications);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const addNotification = useCallback(
    (input: {
      type: NotificationType;
      messageBn: string;
      messageEn: string;
    }) => {
      const item: AppNotification = {
        id: `n-live-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        type: input.type,
        messageBn: input.messageBn,
        messageEn: input.messageEn,
        createdAt: new Date().toISOString(),
        read: false,
      };
      setNotifications((prev) => [item, ...prev]);
    },
    []
  );

  useEffect(() => {
    registerPriceAlertNotifier((payload) => {
      addNotification({
        type: "market",
        messageBn: payload.messageBn,
        messageEn: payload.messageEn,
      });
    });
    return () => registerPriceAlertNotifier(null);
  }, [addNotification]);

  const getRecent = useCallback(
    (limit = 5) =>
      [...notifications]
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
        .slice(0, limit),
    [notifications]
  );

  const getFiltered = useCallback(
    (filter: NotificationFilter) => {
      const sorted = [...notifications].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      if (filter === "all") return sorted;
      return sorted.filter((n) => n.type === filter);
    },
    [notifications]
  );

  const value = useMemo(
    () => ({
      notifications,
      unreadCount,
      markAsRead,
      markAllAsRead,
      addNotification,
      getRecent,
      getFiltered,
    }),
    [
      notifications,
      unreadCount,
      markAsRead,
      markAllAsRead,
      addNotification,
      getRecent,
      getFiltered,
    ]
  );

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationsContext);
  if (!context) {
    throw new Error(
      "useNotifications must be used within NotificationsProvider"
    );
  }
  return context;
}
