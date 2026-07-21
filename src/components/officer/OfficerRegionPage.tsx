"use client";

import Link from "next/link";
import { ChevronRight, Plus, Search } from "lucide-react";
import {
  loadRegionFarmers,
  mockOfficerProfile,
  regionFarmers,
  regionFarmersToMapPins,
  regionUnions,
  type FarmHealthStatus,
  type RegionFarmer,
} from "@/components/officer/officer-data";
import { OfficerFarmerDetailDialog } from "@/components/officer/OfficerFarmerDetailDialog";
import { OfficerRegionFarmerCard } from "@/components/officer/OfficerRegionFarmerCard";
import { OfficerPageHeader, OfficerStatCard } from "@/components/officer/OfficerShared";
import { RegionMiniMap } from "@/components/officer/RegionMiniMap";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatDisplayDate, formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import { useEffect, useMemo, useState } from "react";

type HealthFilter = "all" | FarmHealthStatus;

const HEALTH_VARIANT: Record<FarmHealthStatus, "success" | "warning" | "danger"> = {
  healthy: "success",
  at_risk: "warning",
  critical: "danger",
};

const HEALTH_KEY: Record<
  FarmHealthStatus,
  "officer.healthHealthy" | "officer.healthAtRisk" | "officer.healthCritical"
> = {
  healthy: "officer.healthHealthy",
  at_risk: "officer.healthAtRisk",
  critical: "officer.healthCritical",
};

export function OfficerRegionPage() {
  const { t, lang } = useLanguage();
  const [farmers, setFarmers] = useState<RegionFarmer[]>(regionFarmers);
  const [search, setSearch] = useState("");
  const [unionFilter, setUnionFilter] = useState("all");
  const [healthFilter, setHealthFilter] = useState<HealthFilter>("all");
  const [selected, setSelected] = useState<RegionFarmer | null>(null);

  useEffect(() => {
    setFarmers(loadRegionFarmers());
  }, []);

  const regionName = lang === "bn" ? mockOfficerProfile.regionBn : mockOfficerProfile.regionEn;

  const stats = useMemo(() => {
    const healthy = farmers.filter((f) => f.healthStatus === "healthy").length;
    const atRisk = farmers.filter((f) => f.healthStatus === "at_risk").length;
    const critical = farmers.filter((f) => f.healthStatus === "critical").length;
    return { total: farmers.length, healthy, atRisk, critical };
  }, [farmers]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return farmers.filter((f) => {
      const name = lang === "bn" ? f.farmerNameBn : f.farmerNameEn;
      const village = lang === "bn" ? f.villageBn : f.villageEn;
      const matchSearch =
        !q ||
        name.toLowerCase().includes(q) ||
        village.toLowerCase().includes(q) ||
        (lang === "bn" ? f.farmNameBn : f.farmNameEn).toLowerCase().includes(q);
      const matchUnion =
        unionFilter === "all" ||
        f.unionEn.toLowerCase().includes(unionFilter);
      const matchHealth = healthFilter === "all" || f.healthStatus === healthFilter;
      return matchSearch && matchUnion && matchHealth;
    });
  }, [farmers, search, unionFilter, healthFilter, lang]);

  const mapPins = useMemo(() => regionFarmersToMapPins(filtered), [filtered]);

  return (
    <div className="space-y-6">
      <OfficerPageHeader
        title={t("officer.navRegion")}
        description={t("officer.regionDescExtended").replace("{region}", regionName)}
        action={
          <Button asChild className="h-11 gap-2 bg-krishi-soil hover:bg-krishi-soil/90">
            <Link href="/officer/region/add">
              <Plus className="h-4 w-4" />
              {t("officer.addFarmer")}
            </Link>
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <OfficerStatCard
          label={t("officer.regionStatTotal")}
          value={formatNumber(stats.total, lang)}
        />
        <OfficerStatCard
          label={t("officer.healthHealthy")}
          value={formatNumber(stats.healthy, lang)}
        />
        <OfficerStatCard
          label={t("officer.healthAtRisk")}
          value={formatNumber(stats.atRisk, lang)}
          alert={stats.atRisk > 0}
        />
        <OfficerStatCard
          label={t("officer.healthCritical")}
          value={formatNumber(stats.critical, lang)}
          alert={stats.critical > 0}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="rounded-2xl border border-krishi-mist/80 bg-white p-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-5 lg:col-span-2">
          <h2 className="mb-1 text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">
            {t("officer.regionMapTitle")}
          </h2>
          <p className="mb-4 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
            {t("officer.regionMapHint")}
          </p>
          <RegionMiniMap pins={mapPins.length > 0 ? mapPins : regionFarmersToMapPins(farmers)} />
        </div>

        <div className="rounded-2xl border border-krishi-mist/80 bg-krishi-soil/5 p-4 dark:border-krishi-dark-border dark:bg-krishi-sun/5 sm:p-5 lg:col-span-3">
          <h2 className="text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">
            {t("officer.regionQuickActions")}
          </h2>
          <p className="mt-1 text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {t("officer.regionQuickActionsDesc")}
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Link
              href="/officer/region/add"
              className="group flex min-h-[52px] items-center justify-between rounded-xl border border-krishi-mist/80 bg-white px-4 py-3 transition-all hover:border-krishi-soil/30 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-soil focus-visible:ring-offset-2 dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
            >
              <span className="text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                {t("officer.addFarmer")}
              </span>
              <ChevronRight className="h-4 w-4 text-krishi-soil transition-transform group-hover:translate-x-0.5 dark:text-krishi-sun" />
            </Link>
            <Link
              href="/officer/advisory"
              className="group flex min-h-[52px] items-center justify-between rounded-xl border border-krishi-mist/80 bg-white px-4 py-3 transition-all hover:border-krishi-soil/30 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-soil focus-visible:ring-offset-2 dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
            >
              <span className="text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                {t("officer.navAdvisory")}
              </span>
              <ChevronRight className="h-4 w-4 text-krishi-soil transition-transform group-hover:translate-x-0.5 dark:text-krishi-sun" />
            </Link>
          </div>
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-krishi-mist/80 bg-white p-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="text-base font-bold text-krishi-ink dark:text-krishi-dark-text">
            {t("officer.regionFarmerList")}
            <span className="ml-2 font-data text-sm font-normal text-krishi-ink/50 dark:text-krishi-dark-text/50">
              ({formatNumber(filtered.length, lang)})
            </span>
          </h2>

          <Tabs
            value={healthFilter}
            onValueChange={(v) => setHealthFilter(v as HealthFilter)}
            className="w-full lg:w-auto"
          >
            <TabsList className="grid h-auto w-full grid-cols-2 gap-1 sm:flex sm:w-auto">
              <TabsTrigger value="all" className="min-h-10 px-3 text-xs sm:text-sm">
                {t("officer.filterAll")}
              </TabsTrigger>
              <TabsTrigger value="healthy" className="min-h-10 px-3 text-xs sm:text-sm">
                {t("officer.healthHealthy")}
              </TabsTrigger>
              <TabsTrigger value="at_risk" className="min-h-10 px-3 text-xs sm:text-sm">
                {t("officer.healthAtRisk")}
              </TabsTrigger>
              <TabsTrigger value="critical" className="min-h-10 px-3 text-xs sm:text-sm">
                {t("officer.healthCritical")}
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40" />
            <Input
              className="h-11 rounded-xl pl-9"
              placeholder={t("officer.searchFarmers")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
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

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center rounded-xl border border-dashed border-krishi-mist py-14 text-center dark:border-krishi-dark-border">
            <p className="font-medium text-krishi-ink dark:text-krishi-dark-text">
              {t("officer.regionEmptyTitle")}
            </p>
            <p className="mt-1 max-w-sm text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {t("officer.regionEmptyDesc")}
            </p>
            <Button asChild className="mt-5 h-11 bg-krishi-soil">
              <Link href="/officer/region/add">{t("officer.addFarmer")}</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="grid gap-3 md:hidden">
              {filtered.map((farmer) => (
                <OfficerRegionFarmerCard
                  key={farmer.id}
                  farmer={farmer}
                  onSelect={() => setSelected(farmer)}
                />
              ))}
            </div>

            <div className="hidden overflow-hidden rounded-xl border border-krishi-mist dark:border-krishi-dark-border md:block">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("officer.colFarmer")}</TableHead>
                    <TableHead>{t("officer.colFarm")}</TableHead>
                    <TableHead className="hidden lg:table-cell">{t("officer.colLocation")}</TableHead>
                    <TableHead className="hidden xl:table-cell">{t("officer.colCrop")}</TableHead>
                    <TableHead className="hidden lg:table-cell">{t("officer.colLastReport")}</TableHead>
                    <TableHead>{t("officer.colHealth")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((farmer) => (
                    <TableRow
                      key={farmer.id}
                      className="cursor-pointer"
                      onClick={() => setSelected(farmer)}
                    >
                      <TableCell className="font-medium">
                        {lang === "bn" ? farmer.farmerNameBn : farmer.farmerNameEn}
                      </TableCell>
                      <TableCell>
                        {lang === "bn" ? farmer.farmNameBn : farmer.farmNameEn}
                      </TableCell>
                      <TableCell className="hidden lg:table-cell">
                        {lang === "bn" ? farmer.villageBn : farmer.villageEn}
                      </TableCell>
                      <TableCell className="hidden xl:table-cell">
                        {lang === "bn" ? farmer.currentCropBn : farmer.currentCropEn}
                      </TableCell>
                      <TableCell className="hidden lg:table-cell">
                        {farmer.lastReportDate
                          ? formatDisplayDate(new Date(farmer.lastReportDate), lang)
                          : "—"}
                      </TableCell>
                      <TableCell>
                        <Badge variant={HEALTH_VARIANT[farmer.healthStatus]}>
                          {t(HEALTH_KEY[farmer.healthStatus])}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </>
        )}
      </div>

      <OfficerFarmerDetailDialog
        farmer={selected}
        open={!!selected}
        onOpenChange={(open) => !open && setSelected(null)}
      />
    </div>
  );
}
