"use client";

import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  BarChart3,
  Download,
  PieChart as PieChartIcon,
  TrendingUp,
} from "lucide-react";
import { toast } from "sonner";
import {
  cropDistributionData,
  diseaseFrequencyData,
  diseaseTrendOverTime,
  mockOfficerProfile,
  OFFICER_CHART_COLORS,
  regionUnions,
} from "@/components/officer/officer-data";
import { OfficerOutbreakHeatmap } from "@/components/officer/OfficerOutbreakHeatmap";
import { ReportsChartCard } from "@/components/officer/ReportsChartCard";
import { exportOfficerReport, OfficerPageHeader, OfficerStatCard } from "@/components/officer/OfficerShared";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatDisplayDate, formatNumber } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

const CHART_GRID = "var(--krishi-mist)";
const CHART_AXIS = "var(--krishi-ink)";

export function OfficerReportsPage() {
  const { t, lang } = useLanguage();
  const [dateRange, setDateRange] = useState("30");
  const [unionFilter, setUnionFilter] = useState("all");

  const regionName = lang === "bn" ? mockOfficerProfile.regionBn : mockOfficerProfile.regionEn;

  const barData = useMemo(
    () =>
      diseaseFrequencyData.map((d) => ({
        name: lang === "bn" ? d.diseaseBn : d.diseaseEn,
        count: d.count,
      })),
    [lang]
  );

  const lineData = useMemo(() => {
    const days = dateRange === "90" ? 90 : 30;
    return diseaseTrendOverTime.slice(-days).map((d) => ({
      ...d,
      label: d.date.slice(5),
    }));
  }, [dateRange]);

  const pieData = useMemo(
    () =>
      cropDistributionData.map((c) => ({
        name: lang === "bn" ? c.cropBn : c.cropEn,
        value: c.value,
      })),
    [lang]
  );

  const stats = useMemo(() => {
    const totalReports = diseaseFrequencyData.reduce((s, d) => s + d.count, 0);
    const topDisease = diseaseFrequencyData[0];
    const topCrop = [...cropDistributionData].sort((a, b) => b.value - a.value)[0];
    const recent = lineData.slice(-7);
    const prior = lineData.slice(-14, -7);
    const recentAvg =
      recent.length > 0 ? recent.reduce((s, d) => s + d.reports, 0) / recent.length : 0;
    const priorAvg =
      prior.length > 0 ? prior.reduce((s, d) => s + d.reports, 0) / prior.length : 0;
    const trendUp = recentAvg >= priorAvg;
    return {
      totalReports,
      topDisease: lang === "bn" ? topDisease.diseaseBn : topDisease.diseaseEn,
      topCrop: lang === "bn" ? topCrop.cropBn : topCrop.cropEn,
      trendLabel: trendUp ? t("officer.reportsTrendUp") : t("officer.reportsTrendDown"),
    };
  }, [lang, lineData, t]);

  const unionLabel = useMemo(() => {
    const u = regionUnions.find((item) => item.value === unionFilter);
    if (!u) return regionName;
    return lang === "bn" ? u.bn : u.en;
  }, [unionFilter, lang, regionName]);

  function downloadReport() {
    const rows = [
      [t("officer.reportDisease"), t("officer.reportCount")],
      ...barData.map((d) => [d.name, String(d.count)]),
    ];
    exportOfficerReport(`agrisense-officer-report-${dateRange}d.csv`, rows);
    toast.success(t("officer.reportDownloaded"));
  }

  return (
    <div className="space-y-6">
      <OfficerPageHeader
        title={t("officer.navReports")}
        description={t("officer.reportsDescExtended").replace("{region}", regionName)}
        action={
          <Button
            className="h-11 gap-2 bg-krishi-soil shadow-md hover:bg-krishi-soil/90"
            onClick={downloadReport}
          >
            <Download className="h-4 w-4" />
            {t("officer.downloadReport")}
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <OfficerStatCard
          label={t("officer.reportsStatTotal")}
          value={formatNumber(stats.totalReports, lang)}
        />
        <OfficerStatCard
          label={t("officer.reportsStatTopDisease")}
          value={stats.topDisease}
          sub={t("officer.statTrendSub")}
        />
        <OfficerStatCard
          label={t("officer.reportsStatTopCrop")}
          value={stats.topCrop}
        />
        <OfficerStatCard
          label={t("officer.reportsStatTrend")}
          value={stats.trendLabel}
          alert={stats.trendLabel === t("officer.reportsTrendUp")}
        />
      </div>

      <OfficerOutbreakHeatmap />

      <div className="rounded-2xl border border-krishi-mist/80 bg-white p-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">
              {t("officer.reportsFiltersLabel")}
            </p>
            <p className="mt-0.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
              {t("officer.reportsFiltersDesc").replace("{union}", unionLabel)}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Tabs value={dateRange} onValueChange={setDateRange}>
              <TabsList className="grid h-auto w-full grid-cols-2 sm:w-auto">
                <TabsTrigger value="30" className="min-h-10 px-4">
                  {t("officer.last30Days")}
                </TabsTrigger>
                <TabsTrigger value="90" className="min-h-10 px-4">
                  {t("officer.last90Days")}
                </TabsTrigger>
              </TabsList>
            </Tabs>
            <Select value={unionFilter} onValueChange={setUnionFilter}>
              <SelectTrigger className="h-11 w-full rounded-xl sm:w-[220px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {regionUnions.map((u) => (
                  <SelectItem key={u.value} value={u.value}>
                    {lang === "bn" ? u.bn : u.en}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-5">
        <div className="space-y-3 lg:col-span-2">
          <ReportsChartCard
            title={t("officer.reportsInsightsTitle")}
            subtitle={t("officer.reportsInsightsSub")}
            badge={t("officer.reportsInsightsBadge")}
          >
            <ul className="space-y-3">
              <InsightItem
                icon={Activity}
                title={t("officer.reportsInsight1Title")}
                desc={t("officer.reportsInsight1Desc").replace("{disease}", stats.topDisease)}
              />
              <InsightItem
                icon={PieChartIcon}
                title={t("officer.reportsInsight2Title")}
                desc={t("officer.reportsInsight2Desc").replace("{crop}", stats.topCrop)}
              />
              <InsightItem
                icon={TrendingUp}
                title={t("officer.reportsInsight3Title")}
                desc={stats.trendLabel}
              />
            </ul>
          </ReportsChartCard>

          <ReportsChartCard
            title={t("officer.reportsTableTitle")}
            subtitle={t("officer.chartDiseaseFreq")}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-krishi-mist dark:border-krishi-dark-border">
                    <th className="pb-2 text-left text-xs font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
                      {t("officer.reportDisease")}
                    </th>
                    <th className="pb-2 text-right text-xs font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
                      {t("officer.reportCount")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {barData.map((row, i) => (
                    <tr
                      key={row.name}
                      className={cn(
                        "border-b border-krishi-mist/60 last:border-0 dark:border-krishi-dark-border",
                        i % 2 === 0 && "bg-krishi-rice/30 dark:bg-krishi-dark-bg/30"
                      )}
                    >
                      <td className="py-2.5 font-medium text-krishi-ink dark:text-krishi-dark-text">
                        {row.name}
                      </td>
                      <td className="py-2.5 text-right font-data font-semibold text-krishi-soil dark:text-krishi-sun">
                        {formatNumber(row.count, lang)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ReportsChartCard>
        </div>

        <div className="space-y-5 lg:col-span-3">
          <ReportsChartCard
            title={t("officer.chartTrend")}
            subtitle={
              dateRange === "90" ? t("officer.last90Days") : t("officer.last30Days")
            }
            badge={t("officer.reportsTrendBadge")}
          >
            <div className="h-[280px] w-full sm:h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={lineData} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
                  <defs>
                    <linearGradient id="reportsAreaFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6B4226" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#6B4226" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID} vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 10, fill: CHART_AXIS, opacity: 0.5 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: CHART_AXIS, opacity: 0.5 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid var(--krishi-mist)",
                      fontSize: 12,
                    }}
                    labelFormatter={(_, payload) => {
                      const date = payload?.[0]?.payload?.date;
                      return date
                        ? formatDisplayDate(new Date(date), lang)
                        : "";
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="reports"
                    stroke="#6B4226"
                    strokeWidth={2.5}
                    fill="url(#reportsAreaFill)"
                  />
                  <Line
                    type="monotone"
                    dataKey="reports"
                    stroke="#6B4226"
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{ r: 4, fill: "#F4B942" }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ReportsChartCard>

          <div className="grid gap-5 md:grid-cols-2">
            <ReportsChartCard
              title={t("officer.chartDiseaseFreq")}
              badge={t("officer.reportsBarBadge")}
            >
              <div className="h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData} layout="vertical" margin={{ left: 4, right: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID} horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 10, fill: CHART_AXIS, opacity: 0.5 }} />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={lang === "bn" ? 88 : 96}
                      tick={{ fontSize: 10, fill: CHART_AXIS, opacity: 0.7 }}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 12,
                        border: "1px solid var(--krishi-mist)",
                        fontSize: 12,
                      }}
                    />
                    <Bar dataKey="count" radius={[0, 8, 8, 0]} barSize={14}>
                      {barData.map((_, i) => (
                        <Cell
                          key={i}
                          fill={OFFICER_CHART_COLORS[i % OFFICER_CHART_COLORS.length]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </ReportsChartCard>

            <ReportsChartCard
              title={t("officer.chartCropDist")}
              badge={t("officer.reportsPieBadge")}
            >
              <div className="h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={52}
                      outerRadius={88}
                      paddingAngle={2}
                    >
                      {pieData.map((_, i) => (
                        <Cell
                          key={i}
                          fill={OFFICER_CHART_COLORS[i % OFFICER_CHART_COLORS.length]}
                          stroke="transparent"
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        borderRadius: 12,
                        border: "1px solid var(--krishi-mist)",
                        fontSize: 12,
                      }}
                      formatter={(value) => [`${value ?? 0}%`, t("officer.reportsShare")]}
                    />
                    <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </ReportsChartCard>
          </div>
        </div>
      </div>
    </div>
  );
}

function InsightItem({
  icon: Icon,
  title,
  desc,
}: {
  icon: typeof BarChart3;
  title: string;
  desc: string;
}) {
  return (
    <li className="flex gap-3 rounded-xl border border-krishi-mist/80 bg-krishi-rice/30 p-3 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/30">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-krishi-soil/10 text-krishi-soil dark:bg-krishi-sun/15 dark:text-krishi-sun">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">{title}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
          {desc}
        </p>
      </div>
    </li>
  );
}
