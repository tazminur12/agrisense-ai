import type { LogEventType } from "@/types/admin";
import type { TranslationKey } from "@/lib/translations";
import {
  AlertTriangle,
  CreditCard,
  LogIn,
  Shield,
  UserPlus,
  type LucideIcon,
} from "lucide-react";

export const EVENT_VARIANT: Record<
  LogEventType,
  "default" | "danger" | "success" | "warning"
> = {
  login: "default",
  signup: "success",
  api_error: "danger",
  payment: "warning",
  admin_action: "default",
};

export const EVENT_LABEL: Record<LogEventType, TranslationKey> = {
  login: "admin.eventLogin",
  signup: "admin.eventSignup",
  api_error: "admin.eventApiError",
  payment: "admin.eventPayment",
  admin_action: "admin.eventAdmin",
};

export const EVENT_ICON: Record<LogEventType, LucideIcon> = {
  login: LogIn,
  signup: UserPlus,
  api_error: AlertTriangle,
  payment: CreditCard,
  admin_action: Shield,
};

export const EVENT_ACCENT: Record<LogEventType, string> = {
  login: "bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout",
  signup: "bg-krishi-sprout/25 text-krishi-canopy dark:text-krishi-sprout",
  api_error: "bg-krishi-danger/10 text-krishi-danger",
  payment: "bg-krishi-sun/25 text-krishi-soil dark:text-krishi-sun",
  admin_action: "bg-krishi-leaf/10 text-krishi-leaf",
};

export const EVENT_BORDER: Record<LogEventType, string> = {
  login: "border-l-krishi-canopy dark:border-l-krishi-leaf",
  signup: "border-l-krishi-sprout",
  api_error: "border-l-krishi-danger",
  payment: "border-l-krishi-sun",
  admin_action: "border-l-krishi-leaf",
};

export const EVENT_RING: Record<LogEventType, string> = {
  login: "group-hover:ring-krishi-canopy/20",
  signup: "group-hover:ring-krishi-sprout/30",
  api_error: "group-hover:ring-krishi-danger/25",
  payment: "group-hover:ring-krishi-sun/30",
  admin_action: "group-hover:ring-krishi-leaf/25",
};

export function isLogToday(iso: string): boolean {
  const d = new Date(iso);
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

export function getLogUserInitial(userName: string): string {
  if (userName === "system") return "S";
  return userName.charAt(0);
}

export function isSystemUser(userName: string): boolean {
  return userName === "system";
}
