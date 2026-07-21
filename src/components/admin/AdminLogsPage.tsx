"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Download,
  ScrollText,
  Search,
  Shield,
  Copy,
  Check,
  LogIn,
  UserPlus,
  CreditCard,
} from "lucide-react";
import { AdminLogListCard } from "@/components/admin/AdminLogListCard";
import {
  AdminPageHeader,
  AdminPagination,
  exportToCsv,
} from "@/components/admin/AdminShared";
import { adminLogs, type AdminLog } from "@/components/admin/admin-data";
import {
  EVENT_ACCENT,
  EVENT_ICON,
  EVENT_LABEL,
  EVENT_VARIANT,
  isLogToday,
  isSystemUser,
  getLogUserInitial,
} from "@/components/admin/admin-logs-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { formatLogTimestamp, formatNumber } from "@/lib/format-date";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import type { LogEventType } from "@/types/admin";

const PAGE_SIZE = 6;

type LogQuickTab = "all" | LogEventType;

export function AdminLogsPage() {
  const { lang, t } = useLanguage();
  const [search, setSearch] = useState("");
  const [quickTab, setQuickTab] = useState<LogQuickTab>("all");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<AdminLog | null>(null);
  const [copied, setCopied] = useState(false);

  const stats = useMemo(
    () => ({
      total: adminLogs.length,
      today: adminLogs.filter((l) => isLogToday(l.timestamp)).length,
      errors: adminLogs.filter((l) => l.eventType === "api_error").length,
      admin: adminLogs.filter((l) => l.eventType === "admin_action").length,
      login: adminLogs.filter((l) => l.eventType === "login").length,
      signup: adminLogs.filter((l) => l.eventType === "signup").length,
      payment: adminLogs.filter((l) => l.eventType === "payment").length,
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
          log.eventType.toLowerCase().includes(q) ||
          log.id.toLowerCase().includes(q);
        const matchTab =
          quickTab === "all" || log.eventType === quickTab;
        return matchSearch && matchTab;
      })
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );
  }, [search, quickTab]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const quickTabs: {
    id: LogQuickTab;
    label: string;
    count: number;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "all", label: t("admin.filterAll"), count: stats.total, icon: ScrollText },
    { id: "api_error", label: t("admin.eventApiError"), count: stats.errors, icon: AlertTriangle },
    { id: "admin_action", label: t("admin.eventAdmin"), count: stats.admin, icon: Shield },
    { id: "login", label: t("admin.eventLogin"), count: stats.login, icon: LogIn },
    { id: "signup", label: t("admin.eventSignup"), count: stats.signup, icon: UserPlus },
    { id: "payment", label: t("admin.eventPayment"), count: stats.payment, icon: CreditCard },
  ];

  const handleExport = () => {
    exportToCsv(
      "system-logs.csv",
      ["Timestamp", "Event", "User", "Details", "ID"],
      filtered.map((l) => [l.timestamp, l.eventType, l.userName, l.details, l.id])
    );
  };

  const copyLogId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.navLogs")}
        description={t("admin.logsDescExtended")}
        action={
          <Button
            size="sm"
            variant="outline"
            className="gap-2 rounded-xl border-krishi-mist bg-white dark:bg-krishi-dark-surface"
            onClick={handleExport}
          >
            <Download className="h-4 w-4" />
            {t("admin.export")}
          </Button>
        }
      />

      <section className="relative overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <div
          className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-krishi-canopy/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-krishi-sun/12 blur-3xl"
          aria-hidden
        />
        <div className="relative border-b border-krishi-mist/80 bg-krishi-rice/40 px-5 py-3 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40 sm:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-krishi-soil dark:text-krishi-sun">
            <ScrollText className="h-3.5 w-3.5" />
            {t("admin.logsPlatformBadge")}
          </div>
        </div>
        <div className="relative grid gap-4 p-5 sm:grid-cols-2 sm:p-8 xl:grid-cols-4">
          <HeroStat
            label={t("admin.totalLogsCount")}
            value={formatNumber(stats.total, lang)}
            hint={t("admin.logsTotalHint")}
            accent="text-krishi-canopy dark:text-krishi-sprout"
          />
          <HeroStat
            label={t("admin.logsTodayCount")}
            value={formatNumber(stats.today, lang)}
            hint={t("admin.logsTodayHint")}
            accent="text-krishi-leaf"
            live={stats.today > 0}
            liveLabel={t("admin.logsLiveBadge")}
          />
          <HeroStat
            label={t("admin.logsErrorsCount")}
            value={formatNumber(stats.errors, lang)}
            hint={t("admin.logsErrorsHint")}
            accent="text-krishi-danger"
          />
          <HeroStat
            label={t("admin.logsAdminActions")}
            value={formatNumber(stats.admin, lang)}
            hint={t("admin.logsAdminHint")}
            accent="text-krishi-soil dark:text-krishi-sun"
          />
        </div>
      </section>

      <Card className="overflow-hidden rounded-2xl border-krishi-mist shadow-sm">
        <CardHeader className="space-y-4 border-b border-krishi-mist bg-krishi-rice/50 pb-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
              {t("admin.logsQueueLabel")}
            </p>
            <div className="flex flex-wrap gap-2">
              {quickTabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setQuickTab(tab.id);
                      setPage(1);
                    }}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                      quickTab === tab.id
                        ? "border-krishi-canopy bg-krishi-canopy text-white dark:border-krishi-leaf dark:bg-krishi-leaf"
                        : "border-krishi-mist bg-white text-krishi-ink/70 hover:border-krishi-leaf/50 dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:text-krishi-dark-text/70"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                    <span className="font-mono text-xs opacity-80">
                      {formatNumber(tab.count, lang)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40 dark:text-krishi-dark-text/40" />
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={t("admin.searchLogs")}
              className="rounded-xl bg-white pl-9 dark:bg-krishi-dark-surface"
            />
          </div>
        </CardHeader>

        <CardContent className="p-4">
          {paged.length === 0 ? (
            <div className="flex flex-col items-center py-16 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-krishi-mist/60 dark:bg-krishi-dark-border/60">
                <ScrollText className="h-8 w-8 text-krishi-leaf/60" />
              </div>
              <p className="text-sm font-medium text-krishi-ink/70 dark:text-krishi-dark-text/70">
                {t("admin.noLogsFound")}
              </p>
              <p className="mt-1 max-w-sm text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45">
                {t("admin.logsEmptyHint")}
              </p>
            </div>
          ) : (
            <>
              <div className="grid gap-3 lg:grid-cols-2">
                {paged.map((log) => (
                  <AdminLogListCard
                    key={log.id}
                    log={log}
                    onSelect={setSelected}
                    highlight={log.eventType === "api_error" && isLogToday(log.timestamp)}
                  />
                ))}
              </div>
              <AdminPagination
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
                label={`${formatNumber(filtered.length, lang)} ${t("admin.logsListed")}`}
              />
            </>
          )}
        </CardContent>
      </Card>

      <Sheet
        open={!!selected}
        onOpenChange={(open) => {
          if (!open) {
            setSelected(null);
            setCopied(false);
          }
        }}
      >
        <SheetContent className="w-full overflow-y-auto border-krishi-mist p-0 sm:max-w-md dark:border-krishi-dark-border">
          {selected && (
            <>
              <div
                className={cn(
                  "relative overflow-hidden border-b border-krishi-mist px-6 pb-6 pt-8 dark:border-krishi-dark-border",
                  "bg-gradient-to-br from-krishi-rice via-white to-krishi-mist/40 dark:from-krishi-dark-bg dark:via-krishi-dark-surface dark:to-krishi-dark-border/30"
                )}
              >
                <div
                  className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-krishi-leaf/10 blur-2xl"
                  aria-hidden
                />
                <SheetHeader className="relative text-left">
                  <SheetTitle className="text-lg">{t("admin.logDetailTitle")}</SheetTitle>
                </SheetHeader>
                <div className="relative mt-5 flex items-start gap-4">
                  <div
                    className={cn(
                      "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl shadow-sm",
                      EVENT_ACCENT[selected.eventType]
                    )}
                  >
                    {(() => {
                      const Icon = EVENT_ICON[selected.eventType];
                      return <Icon className="h-7 w-7" />;
                    })()}
                  </div>
                  <div className="min-w-0">
                    <Badge variant={EVENT_VARIANT[selected.eventType]}>
                      {t(EVENT_LABEL[selected.eventType])}
                    </Badge>
                    <p className="mt-2 font-mono text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                      {selected.id}
                    </p>
                    <p className="mt-1 text-sm font-medium text-krishi-leaf">
                      {formatRelativeTime(selected.timestamp, lang)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-5 p-6">
                <DetailBlock label={t("admin.colTimestamp")}>
                  <p className="text-sm font-medium">
                    {formatLogTimestamp(selected.timestamp, lang)}
                  </p>
                  {isLogToday(selected.timestamp) && (
                    <span className="mt-1 inline-flex items-center gap-1 text-xs text-krishi-leaf">
                      <span className="h-1.5 w-1.5 rounded-full bg-krishi-leaf" />
                      {t("admin.logToday")}
                    </span>
                  )}
                </DetailBlock>

                <DetailBlock label={t("admin.colUser")}>
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-xl text-sm font-semibold",
                        isSystemUser(selected.userName)
                          ? "bg-krishi-ink/10 text-krishi-ink/70 dark:bg-krishi-dark-border"
                          : "bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
                      )}
                    >
                      {getLogUserInitial(selected.userName)}
                    </div>
                    <div>
                      <p className="font-medium">{selected.userName}</p>
                      {isSystemUser(selected.userName) && (
                        <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                          {t("admin.logSystemActor")}
                        </p>
                      )}
                    </div>
                  </div>
                </DetailBlock>

                <DetailBlock label={t("admin.colDetails")}>
                  <div className="rounded-xl border border-krishi-mist bg-krishi-rice/50 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50">
                    <p className="text-sm leading-relaxed text-krishi-ink/85 dark:text-krishi-dark-text/85">
                      {selected.details}
                    </p>
                  </div>
                </DetailBlock>

                <DetailBlock label="ID">
                  <div className="flex items-center gap-2">
                    <code className="flex-1 truncate rounded-lg bg-krishi-mist px-3 py-2 font-mono text-xs dark:bg-krishi-dark-border">
                      {selected.id}
                    </code>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="shrink-0 gap-1.5 rounded-xl"
                      onClick={() => copyLogId(selected.id)}
                      aria-label={t("admin.logCopyId")}
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-krishi-leaf" />
                          {t("admin.logCopied")}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          {t("admin.logCopyId")}
                        </>
                      )}
                    </Button>
                  </div>
                </DetailBlock>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}

function HeroStat({
  label,
  value,
  hint,
  accent,
  live,
  liveLabel,
}: {
  label: string;
  value: string;
  hint: string;
  accent: string;
  live?: boolean;
  liveLabel?: string;
}) {
  return (
    <div className="rounded-xl border border-krishi-mist/60 bg-white/80 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">{label}</p>
        {live && (
          <span className="inline-flex items-center gap-1 rounded-full bg-krishi-sprout/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-krishi-leaf">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-krishi-leaf" />
            {liveLabel}
          </span>
        )}
      </div>
      <p className={cn("mt-1 font-mono text-3xl font-semibold", accent)}>{value}</p>
      <p className="mt-1 text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45">{hint}</p>
    </div>
  );
}

function DetailBlock({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
        {label}
      </p>
      <div className="mt-2">{children}</div>
    </div>
  );
}
