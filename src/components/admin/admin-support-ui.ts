import type { TicketPriority, TicketStatus } from "@/types/admin";
import type { TranslationKey } from "@/lib/translations";
import {
  Bot,
  CreditCard,
  HelpCircle,
  Store,
  type LucideIcon,
} from "lucide-react";

export type TicketCategory = "billing" | "ai" | "marketplace" | "general";

export const PRIORITY_VARIANT: Record<
  TicketPriority,
  "danger" | "warning" | "secondary"
> = {
  urgent: "danger",
  normal: "warning",
  low: "secondary",
};

export const PRIORITY_LABEL: Record<TicketPriority, TranslationKey> = {
  urgent: "admin.priorityUrgent",
  normal: "admin.priorityNormal",
  low: "admin.priorityLow",
};

export const STATUS_KEYS: Record<TicketStatus, TranslationKey> = {
  open: "admin.ticketOpen",
  in_progress: "admin.ticketInProgress",
  resolved: "admin.ticketResolved",
};

export const STATUS_VARIANT: Record<TicketStatus, "warning" | "default" | "success"> = {
  open: "warning",
  in_progress: "default",
  resolved: "success",
};

export const CATEGORY_LABEL: Record<TicketCategory, TranslationKey> = {
  billing: "admin.categoryBilling",
  ai: "admin.categoryAi",
  marketplace: "admin.categoryMarketplace",
  general: "admin.categoryGeneral",
};

export const CATEGORY_ICON: Record<TicketCategory, LucideIcon> = {
  billing: CreditCard,
  ai: Bot,
  marketplace: Store,
  general: HelpCircle,
};

export function getTicketLastActivityAt(messages: { at: string }[], createdAt: string) {
  const last = messages[messages.length - 1];
  return last?.at ?? createdAt;
}
