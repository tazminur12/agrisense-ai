"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  AlertTriangle,
  Brain,
  Clock,
  MessageSquare,
  Scan,
  Sparkles,
  ThumbsUp,
  TrendingUp,
  Zap,
} from "lucide-react";
import { AdminAiChartCard } from "@/components/admin/AdminAiChartCard";
import { AdminPageHeader } from "@/components/admin/AdminShared";
import { AI_CHART_COLORS } from "@/components/admin/admin-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { fetchAdminAiAnalytics } from "@/lib/admin/analytics-api";
import type { AdminAiAnalytics } from "@/lib/db/admin-analytics";
import { formatNumber } from "@/lib/format-date";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import type { TranslationKey } from "@/lib/translations";
import type { Language } from "@/types";

const CHART_GRID = "var(--krishi-mist)";
const CHART_AXIS = "color-mix(in srgb, var(--krishi-ink) 50%, transparent)";

type DateRange = "7" | "14" | "30";

export function AdminAiPerformancePage() {
  const { lang, t } = useLanguage();
  const [dateRange, setDateRange] = useState<DateRange>("14");
  const [data, setData] = useState<AdminAiAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const days = Number(dateRange);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(false);
      try {
        const next = await fetchAdminAiAnalytics(days);
        if (!cancelled) setData(next);
      } catch {
        if (!cancelled) {
          setError(true);
          setData(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [days]);

  const apiUsage = data?.apiUsage ?? {
    callsToday: 0,
    callsMonth: 0,
    estimatedCostMonth: 0,
    currency: "BDT" as const,
  };
  const aiModelMetrics = data?.modelMetrics ?? {
    avgConfidence: 0,
    avgResponseMs: null,
    satisfactionRate: 0,
    detectionsToday: 0,
    lowConfidenceCount: 0,
  };
  const chatCategories = data?.chatCategories ?? [];
  const lowConfidenceQueue = data?.lowConfidenceQueue ?? [];

  const feedbackData = useMemo(
    () =>
      (data?.feedbackTrend ?? []).map((d) => {
        const total = d.thumbsUp + d.thumbsDown;
        return {
          label: d.date.slice(5),
          ratio: total > 0 ? Math.round((d.thumbsUp / total) * 100) : 0,
          thumbsUp: d.thumbsUp,
          thumbsDown: d.thumbsDown,
        };
      }),
    [data]
  );

  const apiTrendData = useMemo(
    () =>
      (data?.dailyUsage ?? []).map((d) => ({
        label: d.date.slice(5),
        calls: d.calls,
        cost: d.cost,
      })),
    [data]
  );

  const diseaseData = useMemo(
    () =>
      (data?.topDiseases ?? []).map((d) => ({
        name: lang === "bn" ? d.nameBn : d.nameEn,
        count: d.count,
      })),
    [data, lang]
  );

  const endpointData = useMemo(
    () =>
      (data?.endpointBreakdown ?? []).map((e) => ({
        name: lang === "bn" ? e.labelBn : e.labelEn,
        value: e.pct,
        calls: e.calls,
      })),
    [data, lang]
  );

  const avgFeedback = useMemo(() => {
    const scored = feedbackData.filter((d) => d.thumbsUp + d.thumbsDown > 0);
    if (scored.length === 0) return aiModelMetrics.satisfactionRate;
    return Math.round(
      scored.reduce((s, d) => s + d.ratio, 0) / scored.length
    );
  }, [feedbackData, aiModelMetrics.satisfactionRate]);

  const apiTrendUp = useMemo(() => {
    if (apiTrendData.length < 2) return true;
    const recent = apiTrendData.slice(-3).reduce((s, d) => s + d.calls, 0) / 3;
    const prior = apiTrendData.slice(-6, -3).reduce((s, d) => s + d.calls, 0) / 3;
    return recent >= prior;
  }, [apiTrendData]);

  const maxCategoryCount = Math.max(1, ...chatCategories.map((c) => c.count));

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.navAi")}
        description={t("admin.aiDescExtended")}
        action={
          data ? (
            <span className="rounded-full border border-krishi-sprout/40 bg-krishi-sprout/10 px-2.5 py-1 text-[11px] font-medium text-krishi-leaf">
              {t("admin.analyticsLiveBadge")}
            </span>
          ) : null
        }
      />

      {error ? (
        <div className="rounded-xl border border-[#C44536]/30 bg-[#C44536]/5 px-4 py-3 text-sm">
          {t("admin.analyticsLoadError")}
        </div>
      ) : null}

      <section className="relative overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-krishi-sprout/15 blur-3xl dark:bg-krishi-leaf/10"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-16 h-48 w-48 rounded-full bg-krishi-sun/10 blur-3xl"
          aria-hidden
        />
        <div className="relative border-b border-krishi-mist/80 bg-krishi-rice/40 px-5 py-3 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40 sm:px-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-krishi-canopy dark:text-krishi-sprout">
            <Sparkles className="h-3.5 w-3.5" />
            {t("admin.aiPlatformBadge")}
          </div>
        </div>
        <div className="relative grid gap-3 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-5">
          {loading && !data ? (
            Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-[72px] rounded-xl" />
            ))
          ) : (
            <>
              <StatMini
                icon={Zap}
                label={t("admin.apiCallsToday")}
                value={formatNumber(apiUsage.callsToday, lang)}
                accent="bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
              />
              <StatMini
                icon={Activity}
                label={t("admin.apiCallsMonth")}
                value={formatNumber(apiUsage.callsMonth, lang)}
                sub={apiTrendUp ? t("admin.aiTrendUp") : t("admin.aiTrendDown")}
                accent="bg-krishi-leaf/15 text-krishi-leaf"
              />
              <StatMini
                icon={TrendingUp}
                label={t("admin.estimatedCost")}
                value={`৳${formatNumber(apiUsage.estimatedCostMonth, lang)}`}
                accent="bg-krishi-sun/20 text-krishi-soil dark:text-krishi-sun"
              />
              <StatMini
                icon={ThumbsUp}
                label={t("admin.aiSatisfactionRate")}
                value={`${formatNumber(aiModelMetrics.satisfactionRate, lang)}%`}
                accent="bg-krishi-sprout/25 text-krishi-canopy dark:text-krishi-sprout"
              />
              <StatMini
                icon={Scan}
                label={t("admin.aiDetectionsToday")}
                value={formatNumber(aiModelMetrics.detectionsToday, lang)}
                accent="bg-krishi-canopy/10 text-krishi-canopy dark:text-krishi-sprout"
              />
            </>
          )}
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-3">
        <MetricPill
          icon={Brain}
          label={t("admin.aiAvgConfidence")}
          value={`${formatNumber(aiModelMetrics.avgConfidence, lang)}%`}
        />
        <MetricPill
          icon={Clock}
          label={t("admin.aiAvgResponse")}
          value={
            aiModelMetrics.avgResponseMs == null
              ? t("admin.analyticsConfigured")
              : `${formatNumber(aiModelMetrics.avgResponseMs, lang)} ms`
          }
        />
        <MetricPill
          icon={AlertTriangle}
          label={t("admin.aiLowConfidenceCount")}
          value={formatNumber(
            aiModelMetrics.lowConfidenceCount || lowConfidenceQueue.length,
            lang
          )}
          alert
        />
      </div>

      <Card className="rounded-2xl border-krishi-mist shadow-sm">
        <CardContent className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">
              {t("admin.aiFiltersLabel")}
            </p>
            <p className="mt-0.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
              {t("admin.aiFiltersDesc")}
            </p>
          </div>
          <Tabs
            value={dateRange}
            onValueChange={(v) => setDateRange(v as DateRange)}
          >
            <TabsList className="grid h-auto w-full grid-cols-3 sm:w-auto">
              <TabsTrigger value="7" className="min-h-10 px-4">
                {t("admin.aiLast7Days")}
              </TabsTrigger>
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
        <div className="space-y-5 lg:col-span-2">
          <AdminAiChartCard
            title={t("admin.aiEndpointTitle")}
            subtitle={t("admin.aiEndpointSub")}
            badge={t("admin.aiLiveBadge")}
          >
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={endpointData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={78}
                    paddingAngle={3}
                  >
                    {endpointData.map((_, i) => (
                      <Cell
                        key={i}
                        fill={AI_CHART_COLORS[i % AI_CHART_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value, _name, item) => [
                      `${value ?? 0}% · ${formatNumber(item.payload.calls as number, lang)} ${t("admin.aiCallsLabel")}`,
                      item.payload.name as string,
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="mt-3 space-y-2">
              {endpointData.map((item, i) => (
                <li
                  key={item.name}
                  className="flex items-center justify-between gap-2 text-xs"
                >
                  <span className="flex items-center gap-2 text-krishi-ink/70 dark:text-krishi-dark-text/70">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ background: AI_CHART_COLORS[i % AI_CHART_COLORS.length] }}
                    />
                    {item.name}
                  </span>
                  <span className="font-mono font-semibold text-krishi-canopy dark:text-krishi-sprout">
                    {formatNumber(item.value, lang)}%
                  </span>
                </li>
              ))}
            </ul>
          </AdminAiChartCard>

          <AdminAiChartCard
            title={t("admin.aiInsightsTitle")}
            subtitle={t("admin.aiInsightsSub")}
          >
            <ul className="space-y-3 text-sm">
              <InsightRow
                label={t("admin.aiInsightFeedback")}
                value={`${formatNumber(avgFeedback, lang)}%`}
                positive={avgFeedback >= 85}
              />
              <InsightRow
                label={t("admin.aiInsightTopDisease")}
                value={diseaseData[0]?.name ?? "—"}
              />
              <InsightRow
                label={t("admin.aiInsightChatLeader")}
                value={
                  chatCategories[0]
                    ? lang === "bn"
                      ? chatCategories[0].categoryBn
                      : chatCategories[0].categoryEn
                    : "—"
                }
              />
            </ul>
          </AdminAiChartCard>
        </div>

        <div className="space-y-5 lg:col-span-3">
          <AdminAiChartCard
            title={t("admin.feedbackChart")}
            subtitle={t("admin.aiFeedbackSub")}
            badge={`${formatNumber(avgFeedback, lang)}%`}
          >
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={feedbackData}>
                  <defs>
                    <linearGradient id="feedbackGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8FD19E" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="#8FD19E" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke={CHART_GRID} strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="label" tick={{ fontSize: 10, fill: CHART_AXIS }} />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fontSize: 10, fill: CHART_AXIS }}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value) => [`${value ?? 0}%`, t("admin.feedbackChart")]}
                  />
                  <Area
                    type="monotone"
                    dataKey="ratio"
                    stroke="#3F8C5F"
                    strokeWidth={2.5}
                    fill="url(#feedbackGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </AdminAiChartCard>

          <AdminAiChartCard
            title={t("admin.aiApiTrendTitle")}
            subtitle={t("admin.aiApiTrendSub")}
          >
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={apiTrendData}>
                  <CartesianGrid stroke={CHART_GRID} strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="label" tick={{ fontSize: 10, fill: CHART_AXIS }} />
                  <YAxis tick={{ fontSize: 10, fill: CHART_AXIS }} />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value) => [
                      formatNumber(Number(value ?? 0), lang),
                      t("admin.apiCallsToday"),
                    ]}
                  />
                  <Line
                    type="monotone"
                    dataKey="calls"
                    stroke="#1B4D3E"
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{ r: 4, fill: "#F4B942" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </AdminAiChartCard>
        </div>
      </div>

      <AdminAiChartCard
        title={t("admin.topDiseases")}
        subtitle={t("admin.aiDiseaseChartSub")}
      >
        <div className="h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={diseaseData} layout="vertical" margin={{ left: 8, right: 16 }}>
              <CartesianGrid stroke={CHART_GRID} strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fill: CHART_AXIS }} />
              <YAxis
                dataKey="name"
                type="category"
                width={lang === "bn" ? 120 : 130}
                tick={{ fontSize: 10, fill: CHART_AXIS }}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(value) => [
                  formatNumber(Number(value ?? 0), lang),
                  t("admin.aiDetectionCount"),
                ]}
              />
              <Bar dataKey="count" fill="#3F8C5F" radius={[0, 6, 6, 0]} barSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </AdminAiChartCard>

      <AdminAiChartCard
        title={t("admin.chatCategories")}
        subtitle={t("admin.aiChatSub")}
      >
        {chatCategories.length === 0 ? (
          <p className="py-8 text-center text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {t("admin.analyticsEmpty")}
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {chatCategories.map((cat) => {
              const name = lang === "bn" ? cat.categoryBn : cat.categoryEn;
              const volumePct = Math.round((cat.count / maxCategoryCount) * 100);
              return (
                <div
                  key={cat.categoryEn}
                  className="rounded-xl border border-krishi-mist/80 bg-krishi-rice/30 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/30"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
                        <MessageSquare className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                          {name}
                        </p>
                        <p className="font-mono text-lg font-semibold text-krishi-canopy dark:text-krishi-sprout">
                          {formatNumber(cat.count, lang)}
                        </p>
                      </div>
                    </div>
                    <Badge variant={cat.satisfaction >= 90 ? "success" : "secondary"}>
                      {formatNumber(cat.satisfaction, lang)}% {t("admin.satisfaction")}
                    </Badge>
                  </div>
                  <div className="mt-3">
                    <div className="mb-1 flex justify-between text-[10px] text-krishi-ink/50 dark:text-krishi-dark-text/50">
                      <span>{t("admin.aiVolumeShare")}</span>
                      <span>{formatNumber(volumePct, lang)}%</span>
                    </div>
                    <Progress value={volumePct} className="h-2 bg-krishi-mist dark:bg-krishi-dark-border" />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </AdminAiChartCard>

      <AdminAiChartCard
        title={t("admin.lowConfidenceQueue")}
        subtitle={t("admin.aiQueueSub")}
        badge={formatNumber(lowConfidenceQueue.length, lang)}
      >
        {lowConfidenceQueue.length === 0 ? (
          <p className="py-8 text-center text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {t("admin.analyticsEmpty")}
          </p>
        ) : (
          <>
            <div className="space-y-3 md:hidden">
              {lowConfidenceQueue.map((item) => (
                <LowConfidenceCard key={item.id} item={item} lang={lang} t={t} />
              ))}
            </div>
            <div className="hidden md:block">
              <Table>
                <TableHeader>
                  <TableRow className="border-krishi-mist bg-krishi-mist/20 hover:bg-krishi-mist/20 dark:border-krishi-dark-border dark:bg-krishi-dark-border/20">
                    <TableHead>{t("admin.colDisease")}</TableHead>
                    <TableHead>{t("admin.colCrop")}</TableHead>
                    <TableHead>{t("admin.colOwner")}</TableHead>
                    <TableHead>{t("admin.colConfidence")}</TableHead>
                    <TableHead>{t("admin.filterStatus")}</TableHead>
                    <TableHead className="text-right">{t("admin.colTimestamp")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lowConfidenceQueue.map((item) => (
                    <TableRow
                      key={item.id}
                      className="border-krishi-mist dark:border-krishi-dark-border"
                    >
                      <TableCell className="font-medium">
                        {lang === "bn" ? item.diseaseBn : item.diseaseEn}
                      </TableCell>
                      <TableCell>{lang === "bn" ? item.cropBn : item.cropEn}</TableCell>
                      <TableCell>
                        <Link
                          href={`/admin/users/${item.userId}`}
                          className="text-krishi-canopy hover:underline dark:text-krishi-sprout"
                        >
                          {item.userName}
                        </Link>
                      </TableCell>
                      <TableCell>
                        <Badge variant="danger">{formatNumber(item.confidence, lang)}%</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={item.status === "escalated" ? "warning" : "secondary"}
                        >
                          {item.status === "escalated"
                            ? t("admin.aiStatusEscalated")
                            : t("admin.aiStatusPending")}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                        {formatRelativeTime(item.date, lang)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </>
        )}
      </AdminAiChartCard>
    </div>
  );
}

const tooltipStyle = {
  background: "var(--krishi-dark-surface, #16261E)",
  border: "1px solid var(--krishi-dark-border, #243B30)",
  borderRadius: 10,
  fontSize: 12,
  color: "var(--krishi-dark-text, #E8F0EA)",
};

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
            <p className="text-[10px] text-krishi-leaf dark:text-krishi-sprout">{sub}</p>
          )}
        </div>
      </div>
    </div>
  );
}

function MetricPill({
  icon: Icon,
  label,
  value,
  alert,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  alert?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-2xl border border-krishi-mist bg-white p-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
        alert && "border-krishi-danger/30"
      )}
    >
      <div
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-xl",
          alert
            ? "bg-krishi-danger/10 text-krishi-danger"
            : "bg-krishi-mist/60 text-krishi-canopy dark:bg-krishi-dark-border dark:text-krishi-sprout"
        )}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">{label}</p>
        <p className="font-mono text-xl font-semibold text-krishi-ink dark:text-krishi-dark-text">
          {value}
        </p>
      </div>
    </div>
  );
}

function InsightRow({
  label,
  value,
  positive,
}: {
  label: string;
  value: string;
  positive?: boolean;
}) {
  return (
    <li className="flex items-center justify-between gap-3 border-b border-krishi-mist/60 pb-3 last:border-0 last:pb-0 dark:border-krishi-dark-border">
      <span className="text-krishi-ink/65 dark:text-krishi-dark-text/65">{label}</span>
      <span
        className={cn(
          "text-right font-semibold",
          positive
            ? "text-krishi-leaf dark:text-krishi-sprout"
            : "text-krishi-ink dark:text-krishi-dark-text"
        )}
      >
        {value}
      </span>
    </li>
  );
}

function LowConfidenceCard({
  item,
  lang,
  t,
}: {
  item: AdminAiAnalytics["lowConfidenceQueue"][number];
  lang: Language;
  t: (key: TranslationKey) => string;
}) {
  return (
    <article className="rounded-xl border border-krishi-mist bg-krishi-rice/30 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/30">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
            {lang === "bn" ? item.diseaseBn : item.diseaseEn}
          </p>
          <p className="mt-0.5 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {lang === "bn" ? item.cropBn : item.cropEn}
          </p>
        </div>
        <Badge variant="danger">{formatNumber(item.confidence, lang)}%</Badge>
      </div>
      <div className="mt-3 flex items-center justify-between text-xs">
        <Button asChild variant="link" className="h-auto p-0 text-krishi-canopy dark:text-krishi-sprout">
          <Link href={`/admin/users/${item.userId}`}>{item.userName}</Link>
        </Button>
        <span className="text-krishi-ink/45 dark:text-krishi-dark-text/45">
          {formatRelativeTime(item.date, lang)}
        </span>
      </div>
    </article>
  );
}
