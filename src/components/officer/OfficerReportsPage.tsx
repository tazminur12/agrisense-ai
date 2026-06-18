"use client";

import { useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Download } from "lucide-react";
import { toast } from "sonner";
import {
  cropDistributionData,
  diseaseFrequencyData,
  diseaseTrendOverTime,
  OFFICER_CHART_COLORS,
  regionUnions,
} from "@/components/officer/officer-data";
import { exportOfficerReport, OfficerPageHeader } from "@/components/officer/OfficerShared";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/hooks/useLanguage";

export function OfficerReportsPage() {
  const { t, lang } = useLanguage();
  const [dateRange, setDateRange] = useState("30");
  const [unionFilter, setUnionFilter] = useState("all");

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
    return diseaseTrendOverTime.slice(-days);
  }, [dateRange]);

  const pieData = useMemo(
    () =>
      cropDistributionData.map((c) => ({
        name: lang === "bn" ? c.cropBn : c.cropEn,
        value: c.value,
      })),
    [lang]
  );

  function downloadReport() {
    const rows = [
      [t("officer.reportDisease"), t("officer.reportCount")],
      ...barData.map((d) => [d.name, String(d.count)]),
    ];
    exportOfficerReport(`agrisense-officer-report-${dateRange}d.csv`, rows);
    toast.success(t("officer.reportDownloaded"));
  }

  return (
    <div className="space-y-5">
      <OfficerPageHeader
        title={t("officer.navReports")}
        description={t("officer.reportsDesc")}
        action={
          <Button
            className="bg-krishi-soil hover:bg-krishi-soil/90"
            onClick={downloadReport}
          >
            <Download className="h-4 w-4" />
            {t("officer.downloadReport")}
          </Button>
        }
      />

      <div className="flex flex-wrap gap-3">
        <Select value={dateRange} onValueChange={setDateRange}>
          <SelectTrigger className="w-[160px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="30">{t("officer.last30Days")}</SelectItem>
            <SelectItem value="90">{t("officer.last90Days")}</SelectItem>
          </SelectContent>
        </Select>
        <Select value={unionFilter} onValueChange={setUnionFilter}>
          <SelectTrigger className="w-[200px]">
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

      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title={t("officer.chartDiseaseFreq")}>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={barData} layout="vertical" margin={{ left: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E4ECE6" />
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#6B4226" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title={t("officer.chartCropDist")}>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
                {pieData.map((_, i) => (
                  <Cell key={i} fill={OFFICER_CHART_COLORS[i % OFFICER_CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title={t("officer.chartTrend")}>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E4ECE6" />
            <XAxis dataKey="date" tick={{ fontSize: 10 }} tickFormatter={(v) => v.slice(5)} />
            <YAxis tick={{ fontSize: 10 }} />
            <Tooltip />
            <Line type="monotone" dataKey="reports" stroke="#6B4226" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-krishi-mist bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <h2 className="mb-3 text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
        {title}
      </h2>
      {children}
    </div>
  );
}
