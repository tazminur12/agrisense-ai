"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  CreditCard,
  RefreshCw,
  Search,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { toast } from "sonner";
import { AdminBillingChartCard } from "@/components/admin/AdminBillingChartCard";
import { AdminSubscriptionListCard } from "@/components/admin/AdminSubscriptionListCard";
import { AdminPageHeader, AdminPagination } from "@/components/admin/AdminShared";
import {
  BILLING_CHART_COLORS,
  adminSubscriptions,
  billingRevenueTrend,
  billingSummary,
  failedPayments,
  planChangeLog,
  billingPlanDistribution,
  type AdminSubscription,
} from "@/components/admin/admin-data";
import {
  PAYMENT_METHOD_KEYS,
  SUBSCRIPTION_STATUS_KEYS,
  SUBSCRIPTION_STATUS_VARIANT,
} from "@/components/admin/admin-billing-ui";
import { PLAN_LABEL, PLAN_VARIANT } from "@/components/admin/admin-user-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatNumber, formatShortDate } from "@/lib/format-date";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

const CHART_GRID = "var(--krishi-mist)";
const CHART_AXIS = "color-mix(in srgb, var(--krishi-ink) 50%, transparent)";
const PAGE_SIZE = 5;

type SubTab = "all" | "active" | "failed" | "cancelled";
type DateRange = "14" | "30";

const tooltipStyle = {
  background: "var(--krishi-dark-surface, #16261E)",
  border: "1px solid var(--krishi-dark-border, #243B30)",
  borderRadius: 10,
  fontSize: 12,
  color: "var(--krishi-dark-text, #E8F0EA)",
};

export function AdminBillingPage() {
  const { lang, t } = useLanguage();
  const [subTab, setSubTab] = useState<SubTab>("all");
  const [dateRange, setDateRange] = useState<DateRange>("30");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const days = Number(dateRange);

  const revenueData = useMemo(
    () =>
      billingRevenueTrend.slice(-days).map((d) => ({
        label: d.date.slice(5),
        mrr: d.mrr,
        newSubs: d.newSubs,
      })),
    [days]
  );

  const planChartData = useMemo(
    () =>
      billingPlanDistribution.map((p) => ({
        name: t(PLAN_LABEL[p.plan]),
        value: p.count,
        revenue: p.revenue,
      })),
    [t]
  );

  const filteredSubs = useMemo(() => {
    const q = search.toLowerCase().trim();
    return adminSubscriptions.filter((s) => {
      const matchTab = subTab === "all" || s.status === subTab;
      const matchSearch =
        !q ||
        s.userName.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q);
      return matchTab && matchSearch;
    });
  }, [search, subTab]);

  const totalPages = Math.max(1, Math.ceil(filteredSubs.length / PAGE_SIZE));
  const pagedSubs = filteredSubs.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const subTabs: { id: SubTab; label: string; count: number }[] = [
    { id: "all", label: t("admin.filterAll"), count: adminSubscriptions.length },
    {
      id: "active",
      label: t("admin.billingStatusActive"),
      count: adminSubscriptions.filter((s) => s.status === "active").length,
    },
    {
      id: "failed",
      label: t("admin.billingStatusFailed"),
      count: adminSubscriptions.filter((s) => s.status === "failed").length,
    },
    {
      id: "cancelled",
      label: t("admin.billingStatusCancelled"),
      count: adminSubscriptions.filter((s) => s.status === "cancelled").length,
    },
  ];

  const retryPayment = (id: string) => {
    toast.success(t("admin.paymentRetried"));
    void id;
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.navBilling")}
        description={t("admin.billingDescExtended")}
      />

      <section className="relative overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-krishi-sun/15 blur-3xl"
          aria-hidden
        />
        <div className="relative border-b border-krishi-mist/80 bg-krishi-rice/40 px-5 py-3 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40 sm:px-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-krishi-soil dark:text-krishi-sun">
            <Wallet className="h-3.5 w-3.5" />
            {t("admin.billingPlatformBadge")}
          </div>
        </div>
        <div className="relative grid gap-3 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-5">
          <StatMini
            icon={TrendingUp}
            label="MRR"
            value={`৳${formatNumber(billingSummary.mrr, lang)}`}
            accent="bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
          />
          <StatMini
            icon={Wallet}
            label="ARR"
            value={`৳${formatNumber(billingSummary.arr, lang)}`}
            accent="bg-krishi-sun/20 text-krishi-soil dark:text-krishi-sun"
          />
          <StatMini
            icon={Users}
            label={t("admin.activePaid")}
            value={formatNumber(billingSummary.activePaid, lang)}
            accent="bg-krishi-sprout/25 text-krishi-canopy dark:text-krishi-sprout"
          />
          <StatMini
            icon={AlertTriangle}
            label={t("admin.failedPayments")}
            value={formatNumber(billingSummary.failedPayments, lang)}
            accent="bg-krishi-danger/10 text-krishi-danger"
          />
          <StatMini
            icon={ArrowDownRight}
            label={t("admin.billingChurnRate")}
            value={`${formatNumber(billingSummary.churnRate, lang)}%`}
            sub={`${formatNumber(billingSummary.collectionRate, lang)}% ${t("admin.billingCollectionRate")}`}
            accent="bg-krishi-mist/80 text-krishi-ink/70 dark:bg-krishi-dark-border dark:text-krishi-dark-text/70"
          />
        </div>
      </section>

      <Card className="rounded-2xl border-krishi-mist shadow-sm">
        <CardContent className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">
              {t("admin.billingFiltersLabel")}
            </p>
            <p className="mt-0.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
              {t("admin.billingFiltersDesc")}
            </p>
          </div>
          <Tabs
            value={dateRange}
            onValueChange={(v) => setDateRange(v as DateRange)}
          >
            <TabsList className="grid h-auto w-full grid-cols-2 sm:w-auto">
              <TabsTrigger value="14" className="min-h-10 px-4">
                {t("admin.aiLast14Days")}
              </TabsTrigger>
              <TabsTrigger value="30" className="min-h-10 px-4">
                {t("admin.aiLast30Days")}
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </CardContent>
      </Card>

      <div className="grid gap-5 lg:grid-cols-5">
        <AdminBillingChartCard
          className="lg:col-span-3"
          title={t("admin.billingRevenueTitle")}
          subtitle={t("admin.billingRevenueSub")}
          badge={t("admin.billingLiveBadge")}
        >
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F4B942" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="#F4B942" stopOpacity={0.03} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={CHART_GRID} strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 10, fill: CHART_AXIS }} />
                <YAxis
                  tick={{ fontSize: 10, fill: CHART_AXIS }}
                  tickFormatter={(v) => `৳${formatNumber(v / 1000, lang)}k`}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value) => [
                    `৳${formatNumber(Number(value ?? 0), lang)}`,
                    t("admin.billingDailyMrr"),
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey="mrr"
                  stroke="#6B4226"
                  strokeWidth={2.5}
                  fill="url(#mrrGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </AdminBillingChartCard>

        <AdminBillingChartCard
          className="lg:col-span-2"
          title={t("admin.billingPlanDistribution")}
          subtitle={t("admin.billingPlanDistributionSub")}
        >
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={planChartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={48}
                  outerRadius={72}
                  paddingAngle={3}
                >
                  {planChartData.map((_, i) => (
                    <Cell
                      key={i}
                      fill={BILLING_CHART_COLORS[i % BILLING_CHART_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="mt-3 space-y-2">
            {planChartData.map((item, i) => (
              <li
                key={item.name}
                className="flex items-center justify-between gap-2 text-xs"
              >
                <span className="flex items-center gap-2 text-krishi-ink/70 dark:text-krishi-dark-text/70">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      background: BILLING_CHART_COLORS[i % BILLING_CHART_COLORS.length],
                    }}
                  />
                  {item.name}
                </span>
                <span className="font-mono font-semibold">
                  {formatNumber(item.value, lang)}
                </span>
              </li>
            ))}
          </ul>
        </AdminBillingChartCard>
      </div>

      <AdminBillingChartCard title={t("admin.subscriptionsTable")} subtitle={t("admin.billingSubsSub")}>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
          {subTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setSubTab(tab.id);
                setPage(1);
              }}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                subTab === tab.id
                  ? "border-krishi-canopy bg-krishi-canopy text-white dark:border-krishi-leaf dark:bg-krishi-leaf"
                  : "border-krishi-mist bg-white text-krishi-ink/70 dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
              )}
            >
              {tab.label}
              <span className="font-mono text-xs opacity-80">
                {formatNumber(tab.count, lang)}
              </span>
            </button>
          ))}
          </div>
          <div className="relative w-full sm:w-56">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40" />
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={t("admin.billingSearchSubs")}
              className="rounded-xl bg-white pl-9 dark:bg-krishi-dark-surface"
            />
          </div>
        </div>

        {pagedSubs.length === 0 ? (
          <p className="py-12 text-center text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {t("admin.billingNoSubscriptions")}
          </p>
        ) : (
          <>
            <div className="grid gap-3 md:hidden">
              {pagedSubs.map((sub) => (
                <AdminSubscriptionListCard key={sub.id} subscription={sub} />
              ))}
            </div>
            <div className="hidden md:block">
              <SubscriptionsTable subscriptions={pagedSubs} lang={lang} t={t} />
            </div>
            <AdminPagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
              label={`${formatNumber(filteredSubs.length, lang)} ${t("admin.billingSubsListed")}`}
            />
          </>
        )}
      </AdminBillingChartCard>

      <AdminBillingChartCard
        title={t("admin.failedPaymentsList")}
        subtitle={t("admin.billingFailedSub")}
        badge={formatNumber(failedPayments.length, lang)}
        alert
      >
          <ul className="space-y-3">
            {failedPayments.map((fp) => {
              const reason = lang === "bn" ? fp.reasonBn : fp.reasonEn;
              return (
                <li
                  key={fp.id}
                  className="flex flex-col gap-3 rounded-xl border border-krishi-danger/20 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-krishi-danger/30 dark:bg-krishi-dark-bg/40"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/admin/users/${fp.userId}`}
                      className="font-semibold text-krishi-ink hover:text-krishi-canopy dark:text-krishi-dark-text dark:hover:text-krishi-sprout"
                    >
                      {fp.userName}
                    </Link>
                    <p className="mt-0.5 text-sm text-krishi-danger">{reason}</p>
                    <div className="mt-2 flex flex-wrap gap-2 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                      <span className="font-mono">৳{formatNumber(fp.amount, lang)}</span>
                      <span>·</span>
                      <Badge variant="outline">{t(PLAN_LABEL[fp.plan])}</Badge>
                      <span>·</span>
                      <span>{formatRelativeTime(fp.failedAt, lang)}</span>
                      {fp.retryCount > 0 && (
                        <>
                          <span>·</span>
                          <span>
                            {formatNumber(fp.retryCount, lang)} {t("admin.billingRetries")}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="shrink-0 gap-2 border-krishi-danger/40 text-krishi-danger"
                    onClick={() => retryPayment(fp.id)}
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    {t("admin.retry")}
                  </Button>
                </li>
              );
            })}
          </ul>
        </AdminBillingChartCard>

      <AdminBillingChartCard
        title={t("admin.planChangeLog")}
        subtitle={t("admin.billingPlanChangeSub")}
      >
        <ul className="divide-y divide-krishi-mist dark:divide-krishi-dark-border">
          {planChangeLog.map((log) => (
            <li
              key={log.id}
              className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-krishi-mist/60 dark:bg-krishi-dark-border">
                  <ArrowUpRight className="h-4 w-4 text-krishi-canopy dark:text-krishi-sprout" />
                </div>
                <div>
                  <Link
                    href={`/admin/users/${log.userId}`}
                    className="font-medium text-krishi-ink hover:text-krishi-canopy dark:text-krishi-dark-text dark:hover:text-krishi-sprout"
                  >
                    {log.userName}
                  </Link>
                  <p className="mt-0.5 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                    {t(PLAN_LABEL[log.from])} → {t(PLAN_LABEL[log.to])}
                  </p>
                </div>
              </div>
              <span className="text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45">
                {formatRelativeTime(log.date, lang)}
              </span>
            </li>
          ))}
        </ul>
      </AdminBillingChartCard>
    </div>
  );
}

function StatMini({
  icon: Icon,
  label,
  value,
  sub,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  sub?: string;
  accent: string;
}) {
  return (
    <div className="rounded-xl border border-krishi-mist/60 bg-white/80 p-3 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
      <div className="flex items-center gap-3">
        <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", accent)}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">{label}</p>
          <p className="truncate font-mono text-lg font-semibold text-krishi-canopy dark:text-krishi-sprout">
            {value}
          </p>
          {sub && (
            <p className="text-[10px] text-krishi-ink/45 dark:text-krishi-dark-text/45">{sub}</p>
          )}
        </div>
      </div>
    </div>
  );
}

function SubscriptionsTable({
  subscriptions,
  lang,
  t,
}: {
  subscriptions: AdminSubscription[];
  lang: "bn" | "en";
  t: ReturnType<typeof useLanguage>["t"];
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="border-krishi-mist bg-krishi-mist/20 hover:bg-krishi-mist/20 dark:border-krishi-dark-border dark:bg-krishi-dark-border/20">
          <TableHead>{t("admin.colUser")}</TableHead>
          <TableHead>{t("admin.colPlan")}</TableHead>
          <TableHead>{t("admin.colAmount")}</TableHead>
          <TableHead>{t("admin.billingPaymentMethod")}</TableHead>
          <TableHead>{t("admin.colNextBilling")}</TableHead>
          <TableHead>{t("admin.colStatus")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {subscriptions.map((sub) => (
          <TableRow key={sub.id} className="border-krishi-mist dark:border-krishi-dark-border">
            <TableCell>
              <Link
                href={`/admin/users/${sub.userId}`}
                className="font-medium hover:text-krishi-canopy dark:hover:text-krishi-sprout"
              >
                {sub.userName}
              </Link>
            </TableCell>
            <TableCell>
              <Badge variant={PLAN_VARIANT[sub.plan]}>{t(PLAN_LABEL[sub.plan])}</Badge>
            </TableCell>
            <TableCell className="font-mono">৳{formatNumber(sub.amount, lang)}</TableCell>
            <TableCell>
              <span className="inline-flex items-center gap-1.5 text-sm">
                <CreditCard className="h-3.5 w-3.5 text-krishi-ink/40" />
                {t(PAYMENT_METHOD_KEYS[sub.paymentMethod])}
              </span>
            </TableCell>
            <TableCell>{formatShortDate(sub.nextBilling, lang)}</TableCell>
            <TableCell>
              <Badge variant={SUBSCRIPTION_STATUS_VARIANT[sub.status]}>
                {t(SUBSCRIPTION_STATUS_KEYS[sub.status])}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
