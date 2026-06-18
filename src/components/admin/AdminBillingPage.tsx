"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { AdminPageHeader, AdminStatCard } from "@/components/admin/AdminShared";
import {
  billingSummary,
  adminSubscriptions,
  failedPayments,
  promoCodes,
  planChangeLog,
} from "@/components/admin/admin-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatNumber, formatShortDate } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import type { SubscriptionPlan } from "@/types/admin";

const PLAN_LABEL: Record<SubscriptionPlan, "admin.planFree" | "admin.planPro" | "admin.planEnterprise"> = {
  free: "admin.planFree",
  pro: "admin.planPro",
  enterprise: "admin.planEnterprise",
};

export function AdminBillingPage() {
  const { lang, t } = useLanguage();
  const [codes, setCodes] = useState(promoCodes);

  const retryPayment = (id: string) => {
    toast.success(t("admin.paymentRetried"));
    void id;
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title={t("admin.navBilling")}
        description={t("admin.billingDesc")}
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStatCard
          label="MRR"
          value={`৳${formatNumber(billingSummary.mrr, lang)}`}
        />
        <AdminStatCard
          label="ARR"
          value={`৳${formatNumber(billingSummary.arr, lang)}`}
        />
        <AdminStatCard
          label={t("admin.activePaid")}
          value={formatNumber(billingSummary.activePaid, lang)}
        />
        <AdminStatCard
          label={t("admin.failedPayments")}
          value={formatNumber(billingSummary.failedPayments, lang)}
          alert
        />
      </div>

      <div className="rounded-lg border border-krishi-mist dark:border-krishi-dark-border bg-white dark:bg-krishi-dark-surface p-4">
        <h2 className="mb-3 text-sm font-semibold">{t("admin.subscriptionsTable")}</h2>
        <Table>
          <TableHeader>
            <TableRow className="border-krishi-mist dark:border-krishi-dark-border hover:bg-transparent">
              <TableHead className="text-krishi-ink/60 dark:text-krishi-dark-text/60">{t("admin.colUser")}</TableHead>
              <TableHead className="text-krishi-ink/60 dark:text-krishi-dark-text/60">{t("admin.colPlan")}</TableHead>
              <TableHead className="text-krishi-ink/60 dark:text-krishi-dark-text/60">{t("admin.colAmount")}</TableHead>
              <TableHead className="text-krishi-ink/60 dark:text-krishi-dark-text/60">{t("admin.colNextBilling")}</TableHead>
              <TableHead className="text-krishi-ink/60 dark:text-krishi-dark-text/60">{t("admin.colStatus")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {adminSubscriptions.map((sub) => (
              <TableRow key={sub.id} className="border-krishi-mist dark:border-krishi-dark-border">
                <TableCell>{sub.userName}</TableCell>
                <TableCell>
                  <Badge variant="outline">{t(PLAN_LABEL[sub.plan])}</Badge>
                </TableCell>
                <TableCell className="font-mono">৳{formatNumber(sub.amount, lang)}</TableCell>
                <TableCell>{formatShortDate(sub.nextBilling, lang)}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      sub.status === "active"
                        ? "success"
                        : sub.status === "failed"
                          ? "danger"
                          : "secondary"
                    }
                  >
                    {sub.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-krishi-danger/30 bg-krishi-danger/5 p-4">
          <h2 className="mb-3 text-sm font-semibold text-krishi-danger">
            {t("admin.failedPaymentsList")}
          </h2>
          <ul className="space-y-2">
            {failedPayments.map((fp) => (
              <li
                key={fp.id}
                className="flex items-center justify-between rounded-lg border border-krishi-mist dark:border-krishi-dark-border bg-white dark:bg-krishi-dark-surface px-3 py-2 text-sm"
              >
                <div>
                  <p className="font-medium">{fp.userName}</p>
                  <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">{fp.reason}</p>
                </div>
                <Button size="sm" variant="outline" onClick={() => retryPayment(fp.id)}>
                  <RefreshCw className="h-3.5 w-3.5" />
                  {t("admin.retry")}
                </Button>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-krishi-mist dark:border-krishi-dark-border bg-white dark:bg-krishi-dark-surface p-4">
          <h2 className="mb-3 text-sm font-semibold">{t("admin.promoCodes")}</h2>
          <ul className="space-y-2">
            {codes.map((code) => (
              <li
                key={code.id}
                className="flex items-center justify-between rounded-lg border border-krishi-mist dark:border-krishi-dark-border px-3 py-2"
              >
                <div>
                  <p className="font-mono font-medium">{code.code}</p>
                  <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                    {formatNumber(code.discount, lang)}% · {formatNumber(code.uses, lang)} {t("admin.uses")}
                  </p>
                </div>
                <Switch
                  checked={code.active}
                  onCheckedChange={(checked) =>
                    setCodes((prev) =>
                      prev.map((c) =>
                        c.id === code.id ? { ...c, active: checked } : c
                      )
                    )
                  }
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-lg border border-krishi-mist dark:border-krishi-dark-border bg-white dark:bg-krishi-dark-surface p-4">
        <h2 className="mb-3 text-sm font-semibold">{t("admin.planChangeLog")}</h2>
        <Table>
          <TableBody>
            {planChangeLog.map((log) => (
              <TableRow key={log.id} className="border-krishi-mist dark:border-krishi-dark-border">
                <TableCell>{log.userName}</TableCell>
                <TableCell className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                  {t(PLAN_LABEL[log.from])} → {t(PLAN_LABEL[log.to])}
                </TableCell>
                <TableCell className="text-sm">
                  {formatShortDate(log.date, lang)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
