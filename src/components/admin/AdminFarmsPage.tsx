"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Map,
  List,
  Search,
  Sprout,
  AlertTriangle,
  MapPin,
  ChevronRight,
  ArrowUpDown,
  ShieldCheck,
} from "lucide-react";
import { AdminFarmListCard } from "@/components/admin/AdminFarmListCard";
import { AdminPageHeader, AdminPagination } from "@/components/admin/AdminShared";
import {
  adminFarms,
  getUniqueFarmLocations,
  type AdminFarm,
} from "@/components/admin/admin-data";
import {
  formatFarmLandUnit,
  HEALTH_STATUS_KEYS,
  HEALTH_STATUS_VARIANT,
} from "@/components/admin/admin-farm-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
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
import { formatNumber } from "@/lib/format-date";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 6;

type SortKey = "name" | "owner" | "createdAt" | "diseaseReportCount" | "landSize";
type QuickTab = "all" | "alerts" | "healthy";

export function AdminFarmsPage() {
  const { lang, t } = useLanguage();
  const [view, setView] = useState<"table" | "map">("table");
  const [search, setSearch] = useState("");
  const [quickTab, setQuickTab] = useState<QuickTab>("all");
  const [locationFilter, setLocationFilter] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("createdAt");
  const [sortAsc, setSortAsc] = useState(false);
  const [page, setPage] = useState(1);

  const locations = useMemo(() => getUniqueFarmLocations(adminFarms), []);

  const stats = useMemo(() => {
    const withAlerts = adminFarms.filter((f) => f.diseaseReportCount > 0).length;
    const totalReports = adminFarms.reduce((s, f) => s + f.diseaseReportCount, 0);
    const healthy = adminFarms.filter((f) => f.healthStatus === "healthy").length;
    return {
      total: adminFarms.length,
      withAlerts,
      totalReports,
      regions: locations.length,
      healthy,
    };
  }, [locations.length]);

  const filtered = useMemo(() => {
    let list = [...adminFarms];

    const q = search.toLowerCase().trim();
    if (q) {
      list = list.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.ownerName.toLowerCase().includes(q) ||
          f.location.toLowerCase().includes(q) ||
          f.primaryCropEn.toLowerCase().includes(q) ||
          f.primaryCropBn.includes(q)
      );
    }

    if (locationFilter !== "all") {
      list = list.filter((f) => f.location.startsWith(locationFilter));
    }

    if (quickTab === "alerts") {
      list = list.filter((f) => f.diseaseReportCount > 0);
    } else if (quickTab === "healthy") {
      list = list.filter((f) => f.healthStatus === "healthy");
    }

    list.sort((a, b) => {
      let cmp = 0;
      if (sortKey === "name") cmp = a.name.localeCompare(b.name);
      else if (sortKey === "owner") cmp = a.ownerName.localeCompare(b.ownerName);
      else if (sortKey === "createdAt")
        cmp = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      else if (sortKey === "diseaseReportCount")
        cmp = a.diseaseReportCount - b.diseaseReportCount;
      else if (sortKey === "landSize") cmp = a.landSize - b.landSize;
      return sortAsc ? cmp : -cmp;
    });

    return list;
  }, [search, locationFilter, quickTab, sortKey, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc((v) => !v);
    else {
      setSortKey(key);
      setSortAsc(false);
    }
    setPage(1);
  };

  const quickTabs: { id: QuickTab; label: string; count: number }[] = [
    { id: "all", label: t("admin.filterAll"), count: stats.total },
    { id: "alerts", label: t("admin.farmTabAlerts"), count: stats.withAlerts },
    { id: "healthy", label: t("admin.farmTabHealthy"), count: stats.healthy },
  ];

  const SortableHead = ({
    label,
    sortId,
    className,
  }: {
    label: string;
    sortId: SortKey;
    className?: string;
  }) => (
    <TableHead className={className}>
      <button
        type="button"
        onClick={() => toggleSort(sortId)}
        className="inline-flex items-center gap-1 font-semibold text-krishi-ink/70 transition-colors hover:text-krishi-canopy dark:text-krishi-dark-text/70 dark:hover:text-krishi-sprout"
      >
        {label}
        <ArrowUpDown
          className={cn(
            "h-3.5 w-3.5",
            sortKey === sortId ? "text-krishi-leaf" : "opacity-40"
          )}
        />
      </button>
    </TableHead>
  );

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.navFarms")}
        description={t("admin.farmsDesc")}
        action={
          <div className="flex rounded-xl border border-krishi-mist bg-white p-1 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
            <Button
              size="sm"
              variant={view === "table" ? "default" : "ghost"}
              className={cn("gap-2 rounded-lg", view === "table" && "bg-krishi-canopy")}
              onClick={() => setView("table")}
            >
              <List className="h-4 w-4" />
              <span className="hidden sm:inline">{t("admin.viewTable")}</span>
            </Button>
            <Button
              size="sm"
              variant={view === "map" ? "default" : "ghost"}
              className={cn("gap-2 rounded-lg", view === "map" && "bg-krishi-canopy")}
              onClick={() => setView("map")}
            >
              <Map className="h-4 w-4" />
              <span className="hidden sm:inline">{t("admin.viewMap")}</span>
            </Button>
          </div>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatMini
          icon={Sprout}
          label={t("admin.totalFarmsCount")}
          value={formatNumber(stats.total, lang)}
          accent="bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
        />
        <StatMini
          icon={AlertTriangle}
          label={t("admin.farmsWithAlerts")}
          value={formatNumber(stats.withAlerts, lang)}
          accent="bg-krishi-sun/20 text-krishi-soil"
        />
        <StatMini
          icon={AlertTriangle}
          label={t("admin.totalDiseaseReports")}
          value={formatNumber(stats.totalReports, lang)}
          accent="bg-krishi-danger/10 text-krishi-danger"
        />
        <StatMini
          icon={MapPin}
          label={t("admin.regionsCovered")}
          value={formatNumber(stats.regions, lang)}
          accent="bg-krishi-leaf/10 text-krishi-leaf"
        />
      </div>

      {view === "table" ? (
        <Card className="overflow-hidden rounded-2xl border-krishi-mist shadow-sm">
          <CardHeader className="space-y-4 border-b border-krishi-mist bg-krishi-rice/50 pb-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
            <div className="flex flex-wrap gap-2">
              {quickTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setQuickTab(tab.id);
                    setPage(1);
                  }}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                    quickTab === tab.id
                      ? "border-krishi-canopy bg-krishi-canopy text-white dark:border-krishi-leaf dark:bg-krishi-leaf"
                      : "border-krishi-mist bg-white text-krishi-ink/70 hover:border-krishi-leaf/50 dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:text-krishi-dark-text/70"
                  )}
                >
                  {tab.label}
                  <span
                    className={cn(
                      "font-mono text-xs",
                      quickTab === tab.id
                        ? "text-white/80"
                        : "text-krishi-ink/45 dark:text-krishi-dark-text/45"
                    )}
                  >
                    {formatNumber(tab.count, lang)}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3 lg:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40 dark:text-krishi-dark-text/40" />
                <Input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder={t("admin.searchFarms")}
                  className="rounded-xl bg-white pl-9 dark:bg-krishi-dark-surface"
                />
              </div>
              <Select
                value={locationFilter}
                onValueChange={(v) => {
                  setLocationFilter(v);
                  setPage(1);
                }}
              >
                <SelectTrigger className="rounded-xl bg-white sm:w-44 dark:bg-krishi-dark-surface">
                  <SelectValue placeholder={t("admin.filterLocation")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("admin.allLocations")}</SelectItem>
                  {locations.map((loc) => (
                    <SelectItem key={loc} value={loc}>
                      {loc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
              {formatNumber(filtered.length, lang)} {t("admin.farmsListed")}
            </p>
          </CardHeader>

          <CardContent className="p-0">
            {paged.length === 0 ? (
              <EmptyState message={t("admin.noFarmsFound")} />
            ) : (
              <>
                <div className="grid gap-3 p-4 md:hidden">
                  {paged.map((farm) => (
                    <AdminFarmListCard key={farm.id} farm={farm} />
                  ))}
                </div>

                <div className="hidden md:block">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-krishi-mist bg-krishi-mist/20 hover:bg-krishi-mist/20 dark:border-krishi-dark-border dark:bg-krishi-dark-border/20">
                        <SortableHead label={t("admin.colFarmName")} sortId="name" />
                        <SortableHead label={t("admin.colOwner")} sortId="owner" />
                        <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                          {t("admin.colLocation")}
                        </TableHead>
                        <TableHead className="hidden font-semibold text-krishi-ink/70 lg:table-cell dark:text-krishi-dark-text/70">
                          {t("admin.farmPrimaryCrop")}
                        </TableHead>
                        <SortableHead label={t("admin.colSize")} sortId="landSize" />
                        <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                          {t("admin.farmHealthStatus")}
                        </TableHead>
                        <SortableHead
                          label={t("admin.colDiseaseReports")}
                          sortId="diseaseReportCount"
                          className="text-right"
                        />
                        <TableHead className="hidden w-20 xl:table-cell" />
                      </TableRow>
                    </TableHeader>
                    <TableBody className="bg-white dark:bg-krishi-dark-surface">
                      {paged.map((farm, i) => (
                        <FarmTableRow key={farm.id} farm={farm} striped={i % 2 === 1} />
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <div className="border-t border-krishi-mist px-4 dark:border-krishi-dark-border">
                  <AdminPagination
                    page={page}
                    totalPages={totalPages}
                    onPageChange={setPage}
                    label={`${formatNumber(filtered.length, lang)} ${t("admin.farmsListed")}`}
                  />
                </div>
              </>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card className="overflow-hidden rounded-2xl border-krishi-mist shadow-sm">
          <CardHeader className="border-b border-krishi-mist bg-krishi-rice/50 pb-3 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-base font-semibold">{t("admin.mapViewTitle")}</h2>
              <div className="flex flex-wrap gap-2">
                {quickTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setQuickTab(tab.id)}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                      quickTab === tab.id
                        ? "border-krishi-canopy bg-krishi-canopy text-white"
                        : "border-krishi-mist bg-white text-krishi-ink/70 dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="relative aspect-[16/9] max-h-[480px] bg-gradient-to-br from-krishi-mist via-krishi-rice to-krishi-sprout/20 dark:from-krishi-dark-bg dark:via-krishi-dark-surface dark:to-krishi-dark-border">
              <svg
                viewBox="0 0 400 300"
                className="absolute inset-0 h-full w-full opacity-30 dark:opacity-20"
                aria-hidden
              >
                <path
                  d="M80,120 Q120,80 160,100 T240,90 T320,110 L340,200 Q280,240 200,230 T80,200 Z"
                  fill="currentColor"
                  className="text-krishi-leaf"
                />
              </svg>
              {filtered.map((farm) => {
                const x = ((farm.lng - 88) / 3.5) * 100;
                const y = ((24.8 - farm.lat) / 3) * 100;
                const hasAlert = farm.diseaseReportCount > 0;
                return (
                  <Link
                    key={farm.id}
                    href={`/admin/farms/${farm.id}`}
                    className={cn(
                      "absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-xs font-bold shadow-md transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf",
                      hasAlert
                        ? "border-krishi-sun bg-krishi-sun/30 text-krishi-soil"
                        : "border-krishi-sprout bg-krishi-leaf/40 text-white"
                    )}
                    style={{
                      left: `${Math.min(95, Math.max(5, x))}%`,
                      top: `${Math.min(90, Math.max(10, y))}%`,
                    }}
                    title={farm.name}
                  >
                    {farm.name.charAt(0)}
                  </Link>
                );
              })}
            </div>
            <p className="border-t border-krishi-mist px-4 py-3 text-center text-xs text-krishi-ink/50 dark:border-krishi-dark-border dark:text-krishi-dark-text/50">
              {t("admin.mapHint")} · {formatNumber(filtered.length, lang)}{" "}
              {t("admin.farmsListed")}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function FarmTableRow({ farm, striped }: { farm: AdminFarm; striped: boolean }) {
  const { lang, t } = useLanguage();
  const primaryCrop = lang === "bn" ? farm.primaryCropBn : farm.primaryCropEn;

  return (
    <TableRow
      className={cn(
        "group border-krishi-mist transition-colors hover:bg-krishi-mist/25 dark:border-krishi-dark-border dark:hover:bg-krishi-dark-border/20",
        striped && "bg-krishi-mist/15 dark:bg-krishi-dark-border/10",
        farm.healthStatus === "alert" && "border-l-2 border-l-krishi-sun"
      )}
    >
      <TableCell>
        <Link href={`/admin/farms/${farm.id}`} className="flex items-center gap-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-krishi-canopy/10 text-sm font-semibold text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
            {farm.name.charAt(0)}
          </div>
          <div>
            <p className="font-medium transition-colors group-hover:text-krishi-canopy dark:group-hover:text-krishi-sprout">
              {farm.name}
            </p>
            <code className="text-[10px] text-krishi-ink/40 dark:text-krishi-dark-text/40">
              {farm.id}
            </code>
          </div>
        </Link>
      </TableCell>
      <TableCell>
        <Link
          href={`/admin/users/${farm.ownerId}`}
          className="font-medium text-krishi-ink/80 hover:text-krishi-canopy dark:text-krishi-dark-text/80 dark:hover:text-krishi-sprout"
        >
          {farm.ownerName}
        </Link>
      </TableCell>
      <TableCell>
        <span className="inline-flex items-center gap-1 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-krishi-leaf" />
          {farm.location}
        </span>
      </TableCell>
      <TableCell className="hidden lg:table-cell text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
        {primaryCrop}
      </TableCell>
      <TableCell className="font-mono text-sm">
        {formatNumber(farm.landSize, lang)} {formatFarmLandUnit(farm.landUnit, t)}
      </TableCell>
      <TableCell>
        <Badge variant={HEALTH_STATUS_VARIANT[farm.healthStatus]}>
          {t(HEALTH_STATUS_KEYS[farm.healthStatus])}
        </Badge>
      </TableCell>
      <TableCell className="text-right">
        <Badge variant={farm.diseaseReportCount > 0 ? "warning" : "success"}>
          {formatNumber(farm.diseaseReportCount, lang)}
        </Badge>
      </TableCell>
      <TableCell className="hidden xl:table-cell">
        <div className="flex items-center justify-end gap-1">
          <span className="text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45">
            {formatRelativeTime(farm.lastActivityAt, lang)}
          </span>
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-krishi-canopy opacity-0 transition-opacity group-hover:opacity-100 dark:text-krishi-sprout"
          >
            <Link href={`/admin/farms/${farm.id}`} aria-label={t("admin.viewDetails")}>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}

function StatMini({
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
    <Card className="rounded-2xl border-krishi-mist shadow-sm">
      <CardContent className="flex items-center gap-3 p-4">
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl",
            accent
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {label}
          </p>
          <p className="font-mono text-xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
            {value}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <ShieldCheck className="mb-3 h-10 w-10 text-krishi-ink/20 dark:text-krishi-dark-text/20" />
      <p className="text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
        {message}
      </p>
    </div>
  );
}
