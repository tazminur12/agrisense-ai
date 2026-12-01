"use client";

import { useEffect, useMemo, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { RefreshCw } from "lucide-react";
import { AdminPageHeader, AdminStatCard } from "@/components/admin/AdminShared";
import { PIE_COLORS } from "@/components/admin/admin-data";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchAdminOverviewAnalytics } from "@/lib/admin/analytics-api";
import type { AdminOverviewAnalytics } from "@/lib/db/admin-analytics";
import { formatNumber } from "@/lib/format-date";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";
import { cn } from "@/lib/utils";

const PLAN_LABEL: Record<"free" | "pro" | "enterprise", TranslationKey> = {
  free: "admin.planFree",
  pro: "admin.planPro",
  enterprise: "admin.planEnterprise",
};

function formatTrend(value: number, lang: "bn" | "en") {
  const sign = value > 0 ? "+" : "";
  return `${sign}${formatNumber(value, lang)}%`;
}

export function AdminOverviewPage() {
  const { lang, t } = useLanguage();
  const [data, setData] = useState<AdminOverviewAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function load() {
    setLoading(true);
    setError(false);
    try {
      const next = await fetchAdminOverviewAnalytics();
      setData(next);
    } catch {
      setError(true);
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  const pieData = useMemo(
    () =>
      (data?.planDistribution ?? []).map((p) => ({
        name: t(PLAN_LABEL[p.plan]),
        value: p.count,
      })),
    [data, t]
  );

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title={t("admin.navOverview")}
        description={t("admin.overviewDesc")}
        action={
          <div className="flex items-center gap-2">
            {data ? (
              <span className="rounded-full border border-krishi-sprout/40 bg-krishi-sprout/10 px-2.5 py-1 text-[11px] font-medium text-krishi-leaf">
                {t("admin.analyticsLiveBadge")}
              </span>
            ) : null}
            <Button
              type="button"
              variant="outline"
              className="h-10 min-h-10 gap-2"
              onClick={() => void load()}
              disabled={loading}
            >
              <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
              {t("admin.analyticsRefresh")}
            </Button>
          </div>
        }
      />

      {error ? (
        <div className="rounded-xl border border-[#C44536]/30 bg-[#C44536]/5 px-4 py-3 text-sm text-krishi-ink dark:text-krishi-dark-text">
          {t("admin.analyticsLoadError")}
        </div>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {loading && !data ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-[88px] rounded-xl" />
          ))
        ) : (
          <>
            <AdminStatCard
              label={t("admin.totalUsers")}
              value={formatNumber(data?.stats.totalUsers ?? 0, lang)}
              trend={formatTrend(data?.stats.userGrowthPct ?? 0, lang)}
            />
            <AdminStatCard
              label={t("admin.activeFarms")}
              value={formatNumber(data?.stats.activeFarms ?? 0, lang)}
              trend={formatTrend(data?.stats.farmGrowthPct ?? 0, lang)}
            />
            <AdminStatCard
              label={t("admin.mrr")}
              value={
                lang === "bn"
                  ? `৳${formatNumber(data?.stats.mrr ?? 0, lang)}`
                  : `৳${(data?.stats.mrr ?? 0).toLocaleString()}`
              }
              trend={formatTrend(data?.stats.mrrGrowthPct ?? 0, lang)}
            />
            <AdminStatCard
              label={t("admin.aiCallsToday")}
              value={formatNumber(data?.stats.aiCallsToday ?? 0, lang)}
              trend={formatTrend(data?.stats.aiCallsGrowthPct ?? 0, lang)}
            />
          </>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="rounded-lg border border-krishi-mist bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface lg:col-span-3">
          <h2 className="mb-4 text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
            {t("admin.signupChart")}
          </h2>
          <div className="h-[240px]">
            {loading && !data ? (
              <Skeleton className="h-full w-full rounded-lg" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data?.signupTrend ?? []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#243B30" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 10, fill: "#E8F0EA80" }}
                    tickFormatter={(v) => String(v).slice(5)}
                  />
                  <YAxis tick={{ fontSize: 10, fill: "#E8F0EA80" }} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{
                      background: "#16261E",
                      border: "1px solid #243B30",
                      borderRadius: 8,
                      fontSize: 12,
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="signups"
                    stroke="#8FD19E"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="rounded-lg border border-krishi-mist bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface lg:col-span-2">
          <h2 className="mb-4 text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
            {t("admin.planChart")}
          </h2>
          <div className="h-[240px]">
            {loading && !data ? (
              <Skeleton className="h-full w-full rounded-lg" />
            ) : pieData.every((p) => p.value === 0) ? (
              <div className="flex h-full items-center justify-center text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
                {t("admin.analyticsEmpty")}
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={2}
                  >
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "#16261E",
                      border: "1px solid #243B30",
                      borderRadius: 8,
                      fontSize: 12,
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-krishi-mist bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
          <h2 className="mb-3 text-sm font-semibold">{t("admin.recentActivity")}</h2>
          {loading && !data ? (
            <div className="space-y-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-full rounded-lg" />
              ))}
            </div>
          ) : (data?.recentActivity.length ?? 0) === 0 ? (
            <p className="py-6 text-center text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
              {t("admin.analyticsEmpty")}
            </p>
          ) : (
            <ul className="space-y-2">
              {data!.recentActivity.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start justify-between gap-3 rounded-lg border border-krishi-mist px-3 py-2 text-sm dark:border-krishi-dark-border"
                >
                  <span className="text-krishi-ink/85 dark:text-krishi-dark-text/85">
                    {lang === "bn" ? item.titleBn : item.titleEn}
                  </span>
                  <span className="shrink-0 text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45">
                    {formatRelativeTime(item.time, lang)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-lg border border-krishi-mist bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
          <h2 className="mb-3 text-sm font-semibold">{t("admin.systemHealth")}</h2>
          {loading && !data ? (
            <div className="space-y-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-full rounded-lg" />
              ))}
            </div>
          ) : (
            <ul className="space-y-2">
              {(data?.systemHealth ?? []).map((svc) => (
                <li
                  key={svc.service}
                  className="flex items-center justify-between rounded-lg border border-krishi-mist px-3 py-2.5 dark:border-krishi-dark-border"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        "h-2.5 w-2.5 rounded-full",
                        svc.status === "healthy"
                          ? "bg-krishi-sprout"
                          : svc.status === "degraded"
                            ? "bg-krishi-sun"
                            : "bg-krishi-danger"
                      )}
                    />
                    <span className="text-sm">{svc.service}</span>
                  </div>
                  <span className="font-mono text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                    {svc.latencyMs > 0
                      ? `${svc.latencyMs}ms`
                      : t("admin.analyticsConfigured")}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
