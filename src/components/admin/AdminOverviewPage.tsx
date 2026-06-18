"use client";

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
import { AdminPageHeader, AdminStatCard } from "@/components/admin/AdminShared";
import {
  platformStats,
  signupTrend,
  planDistribution,
  systemHealth,
  recentActivity,
  PIE_COLORS,
} from "@/components/admin/admin-data";
import { formatNumber } from "@/lib/format-date";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export function AdminOverviewPage() {
  const { lang, t } = useLanguage();

  const pieData = planDistribution.map((p) => ({
    name: t(p.labelKey),
    value: p.count,
  }));

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title={t("admin.navOverview")}
        description={t("admin.overviewDesc")}
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStatCard
          label={t("admin.totalUsers")}
          value={formatNumber(platformStats.totalUsers, lang)}
          trend={`+${formatNumber(platformStats.userGrowthPct, lang)}%`}
        />
        <AdminStatCard
          label={t("admin.activeFarms")}
          value={formatNumber(platformStats.activeFarms, lang)}
          trend={`+${formatNumber(platformStats.farmGrowthPct, lang)}%`}
        />
        <AdminStatCard
          label={t("admin.mrr")}
          value={
            lang === "bn"
              ? `৳${formatNumber(platformStats.mrr, lang)}`
              : `৳${platformStats.mrr.toLocaleString()}`
          }
          trend={`+${formatNumber(platformStats.mrrGrowthPct, lang)}%`}
        />
        <AdminStatCard
          label={t("admin.aiCallsToday")}
          value={formatNumber(platformStats.aiCallsToday, lang)}
          trend={`+${formatNumber(platformStats.aiCallsGrowthPct, lang)}%`}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="rounded-lg border border-krishi-mist dark:border-krishi-dark-border bg-white dark:bg-krishi-dark-surface p-4 lg:col-span-3">
          <h2 className="mb-4 text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
            {t("admin.signupChart")}
          </h2>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={signupTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#243B30" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 10, fill: "#E8F0EA80" }}
                  tickFormatter={(v) => v.slice(5)}
                />
                <YAxis tick={{ fontSize: 10, fill: "#E8F0EA80" }} />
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
          </div>
        </div>

        <div className="rounded-lg border border-krishi-mist dark:border-krishi-dark-border bg-white dark:bg-krishi-dark-surface p-4 lg:col-span-2">
          <h2 className="mb-4 text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
            {t("admin.planChart")}
          </h2>
          <div className="h-[240px]">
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
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-krishi-mist dark:border-krishi-dark-border bg-white dark:bg-krishi-dark-surface p-4">
          <h2 className="mb-3 text-sm font-semibold">{t("admin.recentActivity")}</h2>
          <ul className="space-y-2">
            {recentActivity.map((item) => (
              <li
                key={item.id}
                className="flex items-start justify-between gap-3 rounded-lg border border-krishi-mist dark:border-krishi-dark-border px-3 py-2 text-sm"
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
        </div>

        <div className="rounded-lg border border-krishi-mist dark:border-krishi-dark-border bg-white dark:bg-krishi-dark-surface p-4">
          <h2 className="mb-3 text-sm font-semibold">{t("admin.systemHealth")}</h2>
          <ul className="space-y-2">
            {systemHealth.map((svc) => (
              <li
                key={svc.service}
                className="flex items-center justify-between rounded-lg border border-krishi-mist dark:border-krishi-dark-border px-3 py-2.5"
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
                  {svc.latencyMs}ms
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
