"use client";

import Link from "next/link";
import {
  ChevronRight,
  Clock,
  Headphones,
  MapPin,
  MessageSquare,
  User,
} from "lucide-react";
import type { AdminTicket } from "@/components/admin/admin-data";
import {
  CATEGORY_ICON,
  CATEGORY_LABEL,
  PRIORITY_LABEL,
  PRIORITY_VARIANT,
  STATUS_KEYS,
  STATUS_VARIANT,
} from "@/components/admin/admin-support-ui";
import { PLAN_LABEL } from "@/components/admin/admin-user-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatNumber } from "@/lib/format-date";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

interface AdminTicketListCardProps {
  ticket: AdminTicket;
  priority?: boolean;
}

export function AdminTicketListCard({ ticket, priority }: AdminTicketListCardProps) {
  const { lang, t } = useLanguage();
  const subject = lang === "bn" ? ticket.subject : ticket.subjectEn;
  const district = lang === "bn" ? ticket.districtBn : ticket.districtEn;
  const CatIcon = CATEGORY_ICON[ticket.category];
  const isUrgentOpen = ticket.priority === "urgent" && ticket.status === "open";

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-white shadow-sm transition-all hover:border-krishi-leaf/40 hover:shadow-md dark:bg-krishi-dark-surface",
        isUrgentOpen
          ? "border-krishi-danger/30 dark:border-krishi-danger/40"
          : ticket.status === "open"
            ? "border-krishi-sun/35 dark:border-krishi-sun/25"
            : "border-krishi-mist dark:border-krishi-dark-border",
        priority && "ring-2 ring-krishi-sun/25"
      )}
    >
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-krishi-leaf/10 blur-2xl"
        aria-hidden
      />

      <div className="relative p-4">
        <div className="mb-3 flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-krishi-canopy/10 text-sm font-semibold text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
              {ticket.userName.charAt(0)}
            </div>
            <div className="min-w-0">
              <Link
                href={`/admin/support/${ticket.id}`}
                className="line-clamp-2 font-semibold text-krishi-ink transition-colors hover:text-krishi-canopy dark:text-krishi-dark-text dark:hover:text-krishi-sprout"
              >
                {subject}
              </Link>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                <User className="h-3.5 w-3.5 shrink-0" />
                <Link
                  href={`/admin/users/${ticket.userId}`}
                  className="truncate hover:text-krishi-canopy dark:hover:text-krishi-sprout"
                  onClick={(e) => e.stopPropagation()}
                >
                  {ticket.userName}
                </Link>
              </p>
            </div>
          </div>
          <Badge variant={PRIORITY_VARIANT[ticket.priority]} className="shrink-0">
            {t(PRIORITY_LABEL[ticket.priority])}
          </Badge>
        </div>

        <div className="mb-3 flex flex-wrap gap-1.5">
          <Badge variant={STATUS_VARIANT[ticket.status]}>
            {t(STATUS_KEYS[ticket.status])}
          </Badge>
          <Badge variant="outline" className="gap-1">
            <CatIcon className="h-3 w-3" />
            {t(CATEGORY_LABEL[ticket.category])}
          </Badge>
          <Badge variant="secondary">{t(PLAN_LABEL[ticket.userPlan])}</Badge>
        </div>

        <div className="space-y-1 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
          {district && (
            <p className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              {district}
            </p>
          )}
          {ticket.assignee && (
            <p className="flex items-center gap-1.5">
              <Headphones className="h-3.5 w-3.5 shrink-0" />
              {ticket.assignee}
            </p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-krishi-mist/80 pt-3 dark:border-krishi-dark-border">
          <div className="flex items-center gap-3 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
            <span className="inline-flex items-center gap-1">
              <MessageSquare className="h-3.5 w-3.5" />
              {formatNumber(ticket.messages.length, lang)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {formatRelativeTime(ticket.updatedAt, lang)}
            </span>
            <code className="hidden font-mono sm:inline">{ticket.id}</code>
          </div>
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="h-8 gap-1 px-2 text-krishi-canopy dark:text-krishi-sprout"
          >
            <Link href={`/admin/support/${ticket.id}`}>
              {t("admin.viewDetails")}
              <ChevronRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
