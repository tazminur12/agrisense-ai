"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CloudRain,
  Droplets,
  Leaf,
  MapPin,
  Scan,
  Sprout,
  Tractor,
  User,
} from "lucide-react";
import {
  getActivitiesForFarm,
  getAdminFarmById,
  getDiseaseReportsForFarm,
  type AdminFarmActivity,
  type AdminFarmDiseaseReport,
} from "@/components/admin/admin-data";
import {
  formatFarmLandUnit,
  HEALTH_STATUS_KEYS,
  HEALTH_STATUS_VARIANT,
  SEVERITY_KEYS,
  SEVERITY_VARIANT,
} from "@/components/admin/admin-farm-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  formatLogTimestamp,
  formatNumber,
  formatShortDate,
} from "@/lib/format-date";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import type { TranslationKey } from "@/lib/translations";
import type { Language } from "@/types";

const ACTIVITY_ICON: Record<
  AdminFarmActivity["type"],
  React.ComponentType<{ className?: string }>
> = {
  scan: Scan,
  planting: Sprout,
  harvest: Leaf,
  weather: CloudRain,
  irrigation: Droplets,
};

interface AdminFarmDetailPageProps {
  farmId: string;
}

export function AdminFarmDetailPage({ farmId }: AdminFarmDetailPageProps) {
  const { lang, t } = useLanguage();
  const [loaded, setLoaded] = useState(false);

  const farm = useMemo(() => getAdminFarmById(farmId), [farmId]);
  const diseaseReports = useMemo(
    () => (farm ? getDiseaseReportsForFarm(farm.id) : []),
    [farm]
  );
  const activities = useMemo(
    () => (farm ? getActivitiesForFarm(farm.id) : []),
    [farm]
  );

  useEffect(() => {
    setLoaded(true);
  }, []);

  if (!loaded) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-krishi-mist dark:bg-krishi-dark-border" />
        <div className="h-48 animate-pulse rounded-2xl bg-krishi-mist dark:bg-krishi-dark-border" />
      </div>
    );
  }

  if (!farm) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-krishi-mist bg-white py-20 text-center dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <Sprout className="mb-3 h-10 w-10 text-krishi-ink/20 dark:text-krishi-dark-text/20" />
        <p className="text-lg font-medium text-krishi-ink dark:text-krishi-dark-text">
          {t("admin.farmNotFound")}
        </p>
        <Button asChild variant="outline" className="mt-4 gap-2">
          <Link href="/admin/farms">
            <ArrowLeft className="h-4 w-4" />
            {t("admin.farmDetailBack")}
          </Link>
        </Button>
      </div>
    );
  }

  const primaryCrop = lang === "bn" ? farm.primaryCropBn : farm.primaryCropEn;
  const union = lang === "bn" ? farm.unionBn : farm.unionEn;
  const soilType = lang === "bn" ? farm.soilTypeBn : farm.soilTypeEn;
  const openReports = diseaseReports.filter((r) => r.status === "open").length;

  return (
    <div className="space-y-6">
      <Button
        asChild
        variant="ghost"
        size="sm"
        className="w-fit gap-2 text-krishi-ink/70 hover:text-krishi-canopy dark:text-krishi-dark-text/70 dark:hover:text-krishi-sprout"
      >
        <Link href="/admin/farms">
          <ArrowLeft className="h-4 w-4" />
          {t("admin.farmDetailBack")}
        </Link>
      </Button>

      <section className="relative overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-krishi-sprout/15 blur-3xl dark:bg-krishi-leaf/10"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-20 -left-12 h-40 w-40 rounded-full bg-krishi-sun/10 blur-3xl"
          aria-hidden
        />

        <div className="border-b border-krishi-mist/80 bg-krishi-rice/40 px-5 py-2.5 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40 sm:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-krishi-canopy dark:text-krishi-sprout">
            <Tractor className="h-3.5 w-3.5" />
            {t("admin.farmDetailTitle")}
            <span className="text-krishi-ink/25 dark:text-krishi-dark-text/25">·</span>
            <span className="font-mono normal-case tracking-normal text-krishi-ink/55 dark:text-krishi-dark-text/55">
              {farm.id}
            </span>
          </div>
        </div>

        <div className="relative px-5 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-krishi-canopy/10 text-3xl font-semibold text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
              {farm.name.charAt(0)}
            </div>

            <div className="min-w-0 flex-1">
              <h1 className="text-2xl font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text md:text-3xl">
                {farm.name}
              </h1>
              <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                <MapPin className="h-4 w-4 shrink-0" />
                {farm.location}
                <span className="text-krishi-ink/25 dark:text-krishi-dark-text/25">·</span>
                {union}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge variant={HEALTH_STATUS_VARIANT[farm.healthStatus]}>
                  {t(HEALTH_STATUS_KEYS[farm.healthStatus])}
                </Badge>
                <Badge variant="secondary">
                  <Sprout className="mr-1 h-3 w-3" />
                  {primaryCrop}
                </Badge>
                {openReports > 0 && (
                  <Badge variant="warning">
                    {formatNumber(openReports, lang)} {t("admin.farmOpenReports")}
                  </Badge>
                )}
              </div>
              <p className="mt-3 text-sm text-krishi-ink/55 dark:text-krishi-dark-text/55">
                {t("admin.farmLastActivity")}: {formatRelativeTime(farm.lastActivityAt, lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          icon={Sprout}
          label={t("admin.farmActiveCrops")}
          value={formatNumber(farm.activeCropCount, lang)}
          accent="bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
        />
        <MetricCard
          icon={Scan}
          label={t("admin.colDiseaseReports")}
          value={formatNumber(farm.diseaseReportCount, lang)}
          accent="bg-krishi-sun/15 text-krishi-soil dark:text-krishi-sun"
        />
        <MetricCard
          icon={MapPin}
          label={t("admin.colSize")}
          value={`${formatNumber(farm.landSize, lang)} ${formatFarmLandUnit(farm.landUnit, t)}`}
          accent="bg-krishi-leaf/15 text-krishi-leaf"
        />
        <MetricCard
          icon={Leaf}
          label={t("admin.farmSoilType")}
          value={soilType}
          accent="bg-krishi-sprout/20 text-krishi-canopy dark:text-krishi-sprout"
        />
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="h-auto w-full justify-start gap-1 rounded-xl bg-krishi-mist/50 p-1 dark:bg-krishi-dark-border/50 sm:w-auto">
          <TabsTrigger value="overview" className="rounded-lg px-4">
            {t("admin.farmDetailOverview")}
          </TabsTrigger>
          <TabsTrigger value="disease" className="rounded-lg px-4">
            {t("admin.farmDetailDisease")}
          </TabsTrigger>
          <TabsTrigger value="activity" className="rounded-lg px-4">
            {t("admin.farmDetailActivity")}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-0 space-y-4">
          <section className="rounded-2xl border border-krishi-mist bg-white p-5 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-6">
            <h2 className="text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
              {t("admin.farmAccountInfo")}
            </h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <InfoRow
                icon={User}
                label={t("admin.colOwner")}
                value={
                  <Link
                    href={`/admin/users/${farm.ownerId}`}
                    className="text-krishi-canopy hover:underline dark:text-krishi-sprout"
                  >
                    {farm.ownerName}
                  </Link>
                }
              />
              <InfoRow icon={MapPin} label={t("admin.colLocation")} value={farm.location} />
              <InfoRow label={t("admin.farmUnion")} value={union} />
              <InfoRow
                label={t("admin.colSize")}
                value={`${formatNumber(farm.landSize, lang)} ${formatFarmLandUnit(farm.landUnit, t)}`}
              />
              <InfoRow label={t("admin.farmPrimaryCrop")} value={primaryCrop} />
              <InfoRow label={t("admin.farmSoilType")} value={soilType} />
              <InfoRow
                label={t("admin.colCreated")}
                value={formatLogTimestamp(farm.createdAt, lang)}
              />
              <InfoRow
                label={t("admin.farmCoordinates")}
                value={`${farm.lat.toFixed(2)}°, ${farm.lng.toFixed(2)}°`}
              />
            </dl>
          </section>

          <div className="rounded-2xl border border-krishi-sun/30 bg-krishi-sun/10 px-5 py-4 text-sm leading-relaxed text-krishi-soil dark:text-krishi-sun">
            {t("admin.readOnlyFarm")}
          </div>
        </TabsContent>

        <TabsContent value="disease" className="mt-0">
          <DiseaseReportList reports={diseaseReports} lang={lang} t={t} />
        </TabsContent>

        <TabsContent value="activity" className="mt-0">
          <ActivityList activities={activities} lang={lang} t={t} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function DiseaseReportList({
  reports,
  lang,
  t,
}: {
  reports: AdminFarmDiseaseReport[];
  lang: Language;
  t: (key: TranslationKey) => string;
}) {
  if (reports.length === 0) {
    return (
      <section className="rounded-2xl border border-krishi-mist bg-white p-8 text-center shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <Scan className="mx-auto mb-3 h-10 w-10 text-krishi-ink/20 dark:text-krishi-dark-text/20" />
        <p className="text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
          {t("admin.farmNoDiseaseReports")}
        </p>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-krishi-mist bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <ul className="divide-y divide-krishi-mist dark:divide-krishi-dark-border">
        {reports.map((report) => {
          const disease = lang === "bn" ? report.diseaseBn : report.diseaseEn;
          const crop = lang === "bn" ? report.cropBn : report.cropEn;
          return (
            <li key={report.id} className="px-5 py-4 sm:px-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-medium text-krishi-ink dark:text-krishi-dark-text">
                    {disease}
                  </p>
                  <p className="mt-0.5 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                    {crop}
                  </p>
                  <p className="mt-1 text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45">
                    {formatRelativeTime(report.detectedAt, lang)}
                    <span className="mx-1.5">·</span>
                    {formatShortDate(report.detectedAt, lang)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={SEVERITY_VARIANT[report.severity]}>
                    {t(SEVERITY_KEYS[report.severity])}
                  </Badge>
                  <Badge variant="secondary">
                    {formatNumber(report.confidence, lang)}% {t("admin.colConfidence")}
                  </Badge>
                  <Badge variant={report.status === "open" ? "warning" : "success"}>
                    {report.status === "open"
                      ? t("admin.farmReportOpen")
                      : t("admin.farmReportResolved")}
                  </Badge>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function ActivityList({
  activities,
  lang,
  t,
}: {
  activities: AdminFarmActivity[];
  lang: Language;
  t: (key: TranslationKey) => string;
}) {
  if (activities.length === 0) {
    return (
      <section className="rounded-2xl border border-krishi-mist bg-white p-8 text-center shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <p className="text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
          {t("admin.noActivity")}
        </p>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-krishi-mist bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <ul className="divide-y divide-krishi-mist dark:divide-krishi-dark-border">
        {activities.map((item) => {
          const Icon = ACTIVITY_ICON[item.type];
          const title = lang === "bn" ? item.titleBn : item.titleEn;
          return (
            <li key={item.id} className="flex gap-4 px-5 py-4 sm:px-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-krishi-mist/60 dark:bg-krishi-dark-border/60">
                <Icon className="h-4 w-4 text-krishi-canopy dark:text-krishi-sprout" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-krishi-ink dark:text-krishi-dark-text">
                  {title}
                </p>
                <p className="mt-0.5 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                  {formatRelativeTime(item.at, lang)}
                  <span className="mx-1.5">·</span>
                  {formatLogTimestamp(item.at, lang)}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function MetricCard({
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
    <div className="rounded-2xl border border-krishi-mist bg-white p-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl",
            accent
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {label}
          </p>
          <p className="truncate font-mono text-lg font-semibold text-krishi-canopy dark:text-krishi-sprout">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon?: React.ComponentType<{ className?: string }>;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex gap-3">
      {Icon && (
        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-krishi-ink/40 dark:text-krishi-dark-text/40" />
      )}
      <div>
        <dt className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
          {label}
        </dt>
        <dd className="mt-0.5 text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
          {value}
        </dd>
      </div>
    </div>
  );
}
