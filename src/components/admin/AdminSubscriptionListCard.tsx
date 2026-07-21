"use client";

import Link from "next/link";
import { ChevronRight, CreditCard, User } from "lucide-react";
import type { AdminSubscription } from "@/components/admin/admin-data";
import {
  PAYMENT_METHOD_KEYS,
  SUBSCRIPTION_STATUS_KEYS,
  SUBSCRIPTION_STATUS_VARIANT,
} from "@/components/admin/admin-billing-ui";
import { PLAN_LABEL, PLAN_VARIANT } from "@/components/admin/admin-user-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatNumber, formatShortDate } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

interface AdminSubscriptionListCardProps {
  subscription: AdminSubscription;
}

export function AdminSubscriptionListCard({
  subscription,
}: AdminSubscriptionListCardProps) {
  const { lang, t } = useLanguage();

  return (
    <article
      className={cn(
        "rounded-2xl border bg-white p-4 shadow-sm transition-all hover:shadow-md dark:bg-krishi-dark-surface",
        subscription.status === "failed"
          ? "border-krishi-danger/30"
          : "border-krishi-mist dark:border-krishi-dark-border"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link
            href={`/admin/users/${subscription.userId}`}
            className="flex items-center gap-2 font-semibold text-krishi-ink hover:text-krishi-canopy dark:text-krishi-dark-text dark:hover:text-krishi-sprout"
          >
            <User className="h-4 w-4 shrink-0" />
            {subscription.userName}
          </Link>
          <p className="mt-1 font-mono text-lg font-semibold text-krishi-canopy dark:text-krishi-sprout">
            ৳{formatNumber(subscription.amount, lang)}
          </p>
        </div>
        <Badge variant={SUBSCRIPTION_STATUS_VARIANT[subscription.status]}>
          {t(SUBSCRIPTION_STATUS_KEYS[subscription.status])}
        </Badge>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <Badge variant={PLAN_VARIANT[subscription.plan]}>
          {t(PLAN_LABEL[subscription.plan])}
        </Badge>
        <Badge variant="secondary" className="gap-1">
          <CreditCard className="h-3 w-3" />
          {t(PAYMENT_METHOD_KEYS[subscription.paymentMethod])}
        </Badge>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-krishi-mist/80 pt-3 text-xs text-krishi-ink/50 dark:border-krishi-dark-border dark:text-krishi-dark-text/50">
        <span>
          {t("admin.colNextBilling")}: {formatShortDate(subscription.nextBilling, lang)}
        </span>
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="h-8 gap-1 px-2 text-krishi-canopy dark:text-krishi-sprout"
        >
          <Link href={`/admin/users/${subscription.userId}`}>
            {t("admin.viewProfile")}
            <ChevronRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </article>
  );
}
