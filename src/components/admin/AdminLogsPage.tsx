"use client";

import { useMemo, useState } from "react";
import {
  Download,
  Search,
  ScrollText,
  AlertTriangle,
  UserPlus,
  LogIn,
  CreditCard,
  Shield,
  ChevronRight,
  Activity,
} from "lucide-react";
import {
  AdminPageHeader,
  AdminPagination,
  exportToCsv,
} from "@/components/admin/AdminShared";
import { adminLogs, type AdminLog } from "@/components/admin/admin-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { formatLogTimestamp, formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import type { LogEventType } from "@/types/admin";
import type { TranslationKey } from "@/lib/translations";

const PAGE_SIZE = 8;

const EVENT_VARIANT: Record<
  LogEventType,
  "default" | "danger" | "success" | "warning"
> = {
  login: "default",
  signup: "success",
  api_error: "danger",
  payment: "warning",
  admin_action: "default",
};

const EVENT_LABEL: Record<LogEventType, TranslationKey> = {
  login: "admin.eventLogin",
  signup: "admin.eventSignup",
  api_error: "admin.eventApiError",
  payment: "admin.eventPayment",
  admin_action: "admin.eventAdmin",
};

const EVENT_ICON: Record<
  LogEventType,
  React.ComponentType<{ className?: string }>
> = {
  login: LogIn,
  signup: UserPlus,
  api_error: AlertTriangle,
  payment: CreditCard,
  admin_action: Shield,
};

const EVENT_ACCENT: Record<LogEventType, string> = {
  login: "bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout",
  signup: "bg-krishi-sprout/20 text-krishi-canopy dark:text-krishi-sprout",
  api_error: "bg-krishi-danger/10 text-krishi-danger",
  payment: "bg-krishi-sun/20 text-krishi-soil",
  admin_action: "bg-krishi-leaf/10 text-krishi-leaf",
};

function isToday(iso: string): boolean {
  const d = new Date(iso);
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

export function AdminLogsPage() {
  const { lang, t } = useLanguage();
  const [search, setSearch] = useState("");
  const [eventFilter, setEventFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<AdminLog | null>(null);

  const stats = useMemo(
    () => ({
      total: adminLogs.length,
      today: adminLogs.filter((l) => isToday(l.timestamp)).length,
      errors: adminLogs.filter((l) => l.eventType === "api_error").length,
      admin: adminLogs.filter((l) => l.eventType === "admin_action").length,
    }),
    []
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return adminLogs
      .filter((log) => {
        const matchSearch =
          !q ||
          log.userName.toLowerCase().includes(q) ||
          log.details.toLowerCase().includes(q) ||
          log.eventType.toLowerCase().includes(q);
        const matchEvent =
          eventFilter === "all" || log.eventType === eventFilter;
        return matchSearch && matchEvent;
      })
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );
  }, [search, eventFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleExport = () => {
    exportToCsv(
      "system-logs.csv",
      ["Timestamp", "Event", "User", "Details"],
      filtered.map((l) => [l.timestamp, l.eventType, l.userName, l.details])
    );
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.navLogs")}
        description={t("admin.logsDesc")}
        action={
          <Button size="sm" variant="outline" className="gap-2" onClick={handleExport}>
            <Download className="h-4 w-4" />
            {t("admin.export")}
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatMini
          icon={ScrollText}
          label={t("admin.totalLogsCount")}
          value={formatNumber(stats.total, lang)}
          accent="bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
        />
        <StatMini
          icon={Activity}
          label={t("admin.logsTodayCount")}
          value={formatNumber(stats.today, lang)}
          accent="bg-krishi-leaf/10 text-krishi-leaf"
        />
        <StatMini
          icon={AlertTriangle}
          label={t("admin.logsErrorsCount")}
          value={formatNumber(stats.errors, lang)}
          accent="bg-krishi-danger/10 text-krishi-danger"
        />
        <StatMini
          icon={Shield}
          label={t("admin.logsAdminActions")}
          value={formatNumber(stats.admin, lang)}
          accent="bg-krishi-sun/20 text-krishi-soil"
        />
      </div>

      <Card className="overflow-hidden shadow-sm">
        <CardHeader className="border-b border-krishi-mist bg-krishi-mist/30 pb-4 dark:border-krishi-dark-border dark:bg-krishi-dark-border/30">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40 dark:text-krishi-dark-text/40" />
              <Input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder={t("admin.searchLogs")}
                className="bg-white pl-9 dark:bg-krishi-dark-surface"
              />
            </div>
            <Select
              value={eventFilter}
              onValueChange={(v) => {
                setEventFilter(v);
                setPage(1);
              }}
            >
              <SelectTrigger className="w-full bg-white sm:w-44 dark:bg-krishi-dark-surface">
                <SelectValue placeholder={t("admin.colEventType")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("admin.filterAll")}</SelectItem>
                <SelectItem value="login">{t("admin.eventLogin")}</SelectItem>
                <SelectItem value="signup">{t("admin.eventSignup")}</SelectItem>
                <SelectItem value="api_error">{t("admin.eventApiError")}</SelectItem>
                <SelectItem value="payment">{t("admin.eventPayment")}</SelectItem>
                <SelectItem value="admin_action">{t("admin.eventAdmin")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {paged.length === 0 ? (
            <EmptyState message={t("admin.noLogsFound")} />
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="border-krishi-mist bg-krishi-mist/20 hover:bg-krishi-mist/20 dark:border-krishi-dark-border dark:bg-krishi-dark-border/20">
                  <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                    {t("admin.colTimestamp")}
                  </TableHead>
                  <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                    {t("admin.colEventType")}
                  </TableHead>
                  <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                    {t("admin.colUser")}
                  </TableHead>
                  <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                    {t("admin.colDetails")}
                  </TableHead>
                  <TableHead className="w-10" />
                </TableRow>
              </TableHeader>
              <TableBody className="bg-white dark:bg-krishi-dark-surface">
                {paged.map((log, i) => {
                  const Icon = EVENT_ICON[log.eventType];
                  return (
                    <TableRow
                      key={log.id}
                      className={cn(
                        "cursor-pointer border-krishi-mist transition-colors hover:bg-krishi-mist/25 dark:border-krishi-dark-border dark:hover:bg-krishi-dark-border/20",
                        i % 2 === 1 &&
                          "bg-krishi-mist/15 dark:bg-krishi-dark-border/10"
                      )}
                      onClick={() => setSelected(log)}
                    >
                      <TableCell className="whitespace-nowrap">
                        <div className="flex flex-col">
                          <span className="text-sm font-medium">
                            {formatLogTimestamp(log.timestamp, lang)}
                          </span>
                          {isToday(log.timestamp) && (
                            <span className="text-xs text-krishi-leaf">
                              {t("admin.logToday")}
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div
                            className={cn(
                              "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                              EVENT_ACCENT[log.eventType]
                            )}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </div>
                          <Badge variant={EVENT_VARIANT[log.eventType]}>
                            {t(EVENT_LABEL[log.eventType])}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-krishi-mist text-xs font-semibold text-krishi-canopy dark:bg-krishi-dark-border dark:text-krishi-sprout">
                            {log.userName === "system"
                              ? "S"
                              : log.userName.charAt(0)}
                          </div>
                          <span className="text-sm">{log.userName}</span>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-xs truncate text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
                        {log.details}
                      </TableCell>
                      <TableCell>
                        <ChevronRight className="h-4 w-4 text-krishi-ink/30 dark:text-krishi-dark-text/30" />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}

          {filtered.length > 0 && (
            <div className="border-t border-krishi-mist px-4 dark:border-krishi-dark-border">
              <AdminPagination
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
                label={`${formatNumber(filtered.length, lang)} ${t("admin.logsCount")}`}
              />
            </div>
          )}
        </CardContent>
      </Card>

      <Sheet open={!!selected} onOpenChange={() => setSelected(null)}>
        <SheetContent className="w-full sm:max-w-md">
          {selected && (
            <>
              <SheetHeader>
                <SheetTitle>{t("admin.logDetailTitle")}</SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-5">
                <DetailRow
                  label={t("admin.colTimestamp")}
                  value={formatLogTimestamp(selected.timestamp, lang)}
                />
                <DetailRow
                  label={t("admin.colEventType")}
                  value={
                    <div className="flex items-center gap-2">
                      <Badge variant={EVENT_VARIANT[selected.eventType]}>
                        {t(EVENT_LABEL[selected.eventType])}
                      </Badge>
                    </div>
                  }
                />
                <DetailRow
                  label={t("admin.colUser")}
                  value={selected.userName}
                />
                <DetailRow
                  label={t("admin.colDetails")}
                  value={
                    <p className="text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
                      {selected.details}
                    </p>
                  }
                />
                <DetailRow
                  label="ID"
                  value={
                    <code className="rounded bg-krishi-mist px-2 py-0.5 font-mono text-xs dark:bg-krishi-dark-border">
                      {selected.id}
                    </code>
                  }
                />
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}

function StatMini({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-3 p-4">
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl",
            accent
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {label}
          </p>
          <p className="font-mono text-xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
            {value}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-krishi-ink/50 dark:text-krishi-dark-text/50">
        {label}
      </p>
      <div className="mt-1">{value}</div>
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <ScrollText className="mb-3 h-10 w-10 text-krishi-ink/20 dark:text-krishi-dark-text/20" />
      <p className="text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
        {message}
      </p>
    </div>
  );
}
