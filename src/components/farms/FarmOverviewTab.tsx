"use client";

import Link from "next/link";
import {
  Wallet,
  Users,
  Wheat,
  Package,
  Microscope,
  CloudRain,
  Plus,
  ChevronRight,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FarmDashboardStats } from "@/components/farms/FarmDashboardStats";
import { FarmMapBoard } from "@/components/farms/FarmMapBoard";
import { EmptyTabState } from "@/components/farms/EmptyTabState";
import {
  getFarmDashboardStats,
  getRecentFarmActivity,
  type FarmActivityType,
} from "@/components/farms/farm-dashboard-utils";
import { useLanguage } from "@/hooks/useLanguage";
import type { Farm } from "@/components/farms/farms-data";
import { formatPercent, formatShortDate } from "@/lib/format-date";
import { SOIL_TYPE_KEYS } from "@/components/farms/farm-utils";
import { cn } from "@/lib/utils";
import type { TranslationKey } from "@/lib/translations";

interface FarmOverviewTabProps {
  farm: Farm;
}

const QUICK_ACTIONS: {
  href: string;
  labelKey: TranslationKey;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { href: "expenses", labelKey: "farms.addExpense", icon: Wallet },
  { href: "workers", labelKey: "farms.addWorker", icon: Users },
  { href: "harvest", labelKey: "farms.addHarvest", icon: Wheat },
  { href: "inventory", labelKey: "farms.addItem", icon: Package },
];

const ACTIVITY_ICONS: Record<
  FarmActivityType,
  React.ComponentType<{ className?: string }>
> = {
  expense: Wallet,
  worker: Users,
  harvest: Wheat,
  inventory: Package,
  disease: Microscope,
  weather: CloudRain,
};

export function FarmOverviewTab({ farm }: FarmOverviewTabProps) {
  const { lang, t } = useLanguage();
  const stats = getFarmDashboardStats(farm);
  const activity = getRecentFarmActivity(farm, 8);
  const base = `/farms/${farm.id}`;

  return (
    <div className="space-y-6">
      <FarmDashboardStats stats={stats} />

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{t("farms.quickActions")}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2 sm:grid-cols-2">
            {QUICK_ACTIONS.map(({ href, labelKey, icon: Icon }) => (
              <Link
                key={href}
                href={`${base}/${href}`}
                className={cn(
                  "flex min-h-[44px] items-center gap-3 rounded-xl border border-krishi-mist px-4 py-3 text-sm font-medium transition-colors",
                  "hover:border-krishi-leaf hover:bg-krishi-canopy/5 dark:border-krishi-dark-border dark:hover:border-krishi-leaf dark:hover:bg-krishi-leaf/10",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:focus-visible:ring-offset-krishi-dark-bg"
                )}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-krishi-canopy/10 dark:bg-krishi-leaf/15">
                  <Icon className="h-4 w-4 text-krishi-canopy dark:text-krishi-sprout" />
                </div>
                <span className="flex-1">{t(labelKey)}</span>
                <Plus className="h-4 w-4 text-krishi-ink/40 dark:text-krishi-dark-text/40" />
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-base">{t("farms.recentActivity")}</CardTitle>
          </CardHeader>
          <CardContent>
            {activity.length === 0 ? (
              <EmptyTabState title={t("farms.noActivity")} />
            ) : (
              <ul className="space-y-2">
                {activity.map((item) => {
                  const Icon = ACTIVITY_ICONS[item.type];
                  const title = lang === "bn" ? item.titleBn : item.titleEn;
                  const meta = lang === "bn" ? item.metaBn : item.metaEn;

                  return (
                    <li
                      key={item.id}
                      className="flex items-start gap-3 rounded-xl border border-krishi-mist p-3 dark:border-krishi-dark-border"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-krishi-mist/80 dark:bg-krishi-dark-border">
                        <Icon className="h-4 w-4 text-krishi-leaf" aria-hidden />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium leading-snug">{title}</p>
                        {meta && (
                          <p className="mt-0.5 text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                            {meta}
                          </p>
                        )}
                        <p className="mt-1 text-xs text-krishi-ink/40 dark:text-krishi-dark-text/40">
                          {formatShortDate(item.date, lang)}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Microscope className="h-4 w-4 text-krishi-leaf" />
                {t("farms.recentDiseaseReports")}
              </CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/disease-detection" className="gap-1">
                  {t("dashboard.viewAll")}
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              {farm.diseaseReports.length === 0 ? (
                <EmptyTabState title={t("farms.noDiseaseReports")} />
              ) : (
                <ul className="space-y-2">
                  {farm.diseaseReports.slice(0, 3).map((report) => (
                    <li
                      key={report.id}
                      className="flex items-center justify-between rounded-xl border border-krishi-mist p-3 dark:border-krishi-dark-border"
                    >
                      <div>
                        <p className="text-sm font-medium">
                          {lang === "bn" ? report.diseaseBn : report.diseaseEn}
                        </p>
                        <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                          {formatShortDate(report.date, lang)}
                        </p>
                      </div>
                      <span className="font-mono text-sm text-krishi-leaf">
                        {formatPercent(report.confidence, lang)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <CloudRain className="h-4 w-4 text-krishi-sun" />
                {t("farms.recentWeatherAlerts")}
              </CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/weather" className="gap-1">
                  {t("dashboard.viewAll")}
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              {farm.weatherAlerts.length === 0 ? (
                <EmptyTabState title={t("farms.noWeatherAlerts")} />
              ) : (
                <ul className="space-y-2">
                  {farm.weatherAlerts.map((alert) => (
                    <li
                      key={alert.id}
                      className={cn(
                        "rounded-xl border p-3 text-sm",
                        alert.severity === "warning"
                          ? "border-krishi-danger/30 bg-krishi-danger/10"
                          : "border-krishi-sun/40 bg-krishi-sun/15"
                      )}
                    >
                      {lang === "bn" ? alert.messageBn : alert.messageEn}
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <FarmMapBoard farms={[farm]} selectedId={farm.id} compact />

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{t("farms.farmInfo")}</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <InfoItem label={t("farms.farmName")} value={farm.name} />
            <InfoItem label={t("farms.location")} value={farm.location} />
            <InfoItem
              label={t("farms.currentCrop")}
              value={
                <Badge variant="success">
                  {lang === "bn" ? farm.currentCropBn : farm.currentCropEn}
                </Badge>
              }
            />
            <InfoItem
              label={t("farms.soilType")}
              value={t(SOIL_TYPE_KEYS[farm.soilType])}
            />
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}

function InfoItem({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div>
      <dt className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
        {label}
      </dt>
      <dd className="mt-1 text-sm font-medium">{value}</dd>
    </div>
  );
}
