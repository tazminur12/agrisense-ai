"use client";

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { AdminPageHeader, AdminStatCard } from "@/components/admin/AdminShared";
import {
  aiFeedbackTrend,
  topDiseases,
  chatCategories,
  apiUsage,
  lowConfidenceQueue,
} from "@/components/admin/admin-data";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";

export function AdminAiPerformancePage() {
  const { lang, t } = useLanguage();

  const diseaseData = topDiseases.map((d) => ({
    name: lang === "bn" ? d.nameBn : d.nameEn,
    count: d.count,
  }));

  const feedbackRatio = aiFeedbackTrend.map((d) => ({
    date: d.date.slice(5),
    ratio: Math.round((d.thumbsUp / (d.thumbsUp + d.thumbsDown)) * 100),
  }));

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title={t("admin.navAi")}
        description={t("admin.aiDesc")}
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <AdminStatCard
          label={t("admin.apiCallsToday")}
          value={formatNumber(apiUsage.callsToday, lang)}
        />
        <AdminStatCard
          label={t("admin.apiCallsMonth")}
          value={formatNumber(apiUsage.callsMonth, lang)}
        />
        <AdminStatCard
          label={t("admin.estimatedCost")}
          value={`৳${formatNumber(apiUsage.estimatedCostMonth, lang)}`}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-krishi-mist dark:border-krishi-dark-border bg-white dark:bg-krishi-dark-surface p-4">
          <h2 className="mb-4 text-sm font-semibold">{t("admin.feedbackChart")}</h2>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={feedbackRatio}>
                <CartesianGrid strokeDasharray="3 3" stroke="#243B30" />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#E8F0EA80" }} />
                <YAxis tick={{ fontSize: 10, fill: "#E8F0EA80" }} domain={[60, 100]} />
                <Tooltip contentStyle={{ background: "#16261E", border: "1px solid #243B30", borderRadius: 8, fontSize: 12 }} />
                <Line type="monotone" dataKey="ratio" stroke="#8FD19E" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg border border-krishi-mist dark:border-krishi-dark-border bg-white dark:bg-krishi-dark-surface p-4">
          <h2 className="mb-4 text-sm font-semibold">{t("admin.topDiseases")}</h2>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={diseaseData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#243B30" />
                <XAxis type="number" tick={{ fontSize: 10, fill: "#E8F0EA80" }} />
                <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 9, fill: "#E8F0EA80" }} />
                <Tooltip contentStyle={{ background: "#16261E", border: "1px solid #243B30", borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="count" fill="#3F8C5F" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-krishi-mist dark:border-krishi-dark-border bg-white dark:bg-krishi-dark-surface p-4">
        <h2 className="mb-3 text-sm font-semibold">{t("admin.chatCategories")}</h2>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {chatCategories.map((cat) => (
            <div key={cat.categoryEn} className="rounded-lg border border-krishi-mist dark:border-krishi-dark-border p-3">
              <p className="text-sm font-medium">
                {lang === "bn" ? cat.categoryBn : cat.categoryEn}
              </p>
              <p className="mt-1 font-mono text-lg">
                {formatNumber(cat.count, lang)}
              </p>
              <p className="text-xs text-krishi-sprout">
                {formatNumber(cat.satisfaction, lang)}% {t("admin.satisfaction")}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-krishi-mist dark:border-krishi-dark-border bg-white dark:bg-krishi-dark-surface p-4">
        <h2 className="mb-3 text-sm font-semibold">{t("admin.lowConfidenceQueue")}</h2>
        <Table>
          <TableHeader>
            <TableRow className="border-krishi-mist dark:border-krishi-dark-border hover:bg-transparent">
              <TableHead className="text-krishi-ink/60 dark:text-krishi-dark-text/60">{t("admin.colDisease")}</TableHead>
              <TableHead className="text-krishi-ink/60 dark:text-krishi-dark-text/60">{t("admin.colCrop")}</TableHead>
              <TableHead className="text-krishi-ink/60 dark:text-krishi-dark-text/60">{t("admin.colConfidence")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {lowConfidenceQueue.map((item) => (
              <TableRow key={item.id} className="border-krishi-mist dark:border-krishi-dark-border">
                <TableCell>
                  {lang === "bn" ? item.diseaseBn : item.diseaseEn}
                </TableCell>
                <TableCell>{lang === "bn" ? item.cropBn : item.cropEn}</TableCell>
                <TableCell>
                  <Badge variant="danger">{formatNumber(item.confidence, lang)}%</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
