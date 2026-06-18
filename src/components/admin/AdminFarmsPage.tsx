"use client";

import { useMemo, useState } from "react";
import {
  Map,
  List,
  Search,
  Sprout,
  AlertTriangle,
  MapPin,
  ChevronRight,
  ArrowUpDown,
} from "lucide-react";
import { AdminPageHeader, AdminPagination } from "@/components/admin/AdminShared";
import { adminFarms, type AdminFarm } from "@/components/admin/admin-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { formatNumber, formatShortDate } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import type { TranslationKey } from "@/lib/translations";

const PAGE_SIZE = 5;

const UNIT_KEYS: Record<string, TranslationKey> = {
  bigha: "farms.unitBigha",
  acre: "farms.unitAcre",
  hectare: "farms.unitHectare",
};

type SortKey = "name" | "owner" | "createdAt" | "diseaseReportCount" | "landSize";

function formatLandUnit(unit: string, t: (k: TranslationKey) => string): string {
  const key = UNIT_KEYS[unit];
  return key ? t(key) : unit;
}

function getUniqueLocations(farms: AdminFarm[]): string[] {
  return [...new Set(farms.map((f) => f.location.split(",")[0]?.trim() ?? f.location))];
}

export function AdminFarmsPage() {
  const { lang, t } = useLanguage();
  const [view, setView] = useState<"table" | "map">("table");
  const [selected, setSelected] = useState<AdminFarm | null>(null);
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("createdAt");
  const [sortAsc, setSortAsc] = useState(false);
  const [page, setPage] = useState(1);

  const locations = useMemo(() => getUniqueLocations(adminFarms), []);

  const stats = useMemo(() => {
    const withAlerts = adminFarms.filter((f) => f.diseaseReportCount > 0).length;
    const totalReports = adminFarms.reduce((s, f) => s + f.diseaseReportCount, 0);
    return {
      total: adminFarms.length,
      withAlerts,
      totalReports,
      regions: locations.length,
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
          f.location.toLowerCase().includes(q)
      );
    }

    if (locationFilter !== "all") {
      list = list.filter((f) => f.location.startsWith(locationFilter));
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
  }, [search, locationFilter, sortKey, sortAsc]);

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
              className={cn("gap-2", view === "table" && "bg-krishi-canopy")}
              onClick={() => setView("table")}
            >
              <List className="h-4 w-4" />
              <span className="hidden sm:inline">{t("admin.viewTable")}</span>
            </Button>
            <Button
              size="sm"
              variant={view === "map" ? "default" : "ghost"}
              className={cn("gap-2", view === "map" && "bg-krishi-canopy")}
              onClick={() => setView("map")}
            >
              <Map className="h-4 w-4" />
              <span className="hidden sm:inline">{t("admin.viewMap")}</span>
            </Button>
          </div>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-canopy/10 dark:bg-krishi-leaf/15">
              <Sprout className="h-5 w-5 text-krishi-canopy dark:text-krishi-sprout" />
            </div>
            <div>
              <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                {t("admin.totalFarmsCount")}
              </p>
              <p className="font-mono text-xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
                {formatNumber(stats.total, lang)}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-sun/20">
              <AlertTriangle className="h-5 w-5 text-krishi-soil" />
            </div>
            <div>
              <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                {t("admin.farmsWithAlerts")}
              </p>
              <p className="font-mono text-xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
                {formatNumber(stats.withAlerts, lang)}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-danger/10">
              <AlertTriangle className="h-5 w-5 text-krishi-danger" />
            </div>
            <div>
              <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                {t("admin.totalDiseaseReports")}
              </p>
              <p className="font-mono text-xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
                {formatNumber(stats.totalReports, lang)}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-leaf/10">
              <MapPin className="h-5 w-5 text-krishi-leaf" />
            </div>
            <div>
              <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                {t("admin.regionsCovered")}
              </p>
              <p className="font-mono text-xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
                {formatNumber(stats.regions, lang)}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {view === "table" ? (
        <Card className="overflow-hidden shadow-sm">
          <CardHeader className="border-b border-krishi-mist bg-krishi-mist/30 pb-4 dark:border-krishi-dark-border dark:bg-krishi-dark-border/30">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <CardTitle className="text-base font-semibold">
                {t("admin.farmsTableTitle")}
              </CardTitle>
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative sm:w-56">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40 dark:text-krishi-dark-text/40" />
                  <Input
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setPage(1);
                    }}
                    placeholder={t("admin.searchFarms")}
                    className="bg-white pl-9 dark:bg-krishi-dark-surface"
                  />
                </div>
                <Select
                  value={locationFilter}
                  onValueChange={(v) => {
                    setLocationFilter(v);
                    setPage(1);
                  }}
                >
                  <SelectTrigger className="w-full bg-white sm:w-44 dark:bg-krishi-dark-surface">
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
            </div>
          </CardHeader>

          <CardContent className="p-0">
            {paged.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <Sprout className="mb-3 h-10 w-10 text-krishi-ink/20 dark:text-krishi-dark-text/20" />
                <p className="text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
                  {t("admin.noFarmsFound")}
                </p>
              </div>
            ) : (
              <>
                <Table>
                  <TableHeader>
                    <TableRow className="border-krishi-mist bg-krishi-mist/20 hover:bg-krishi-mist/20 dark:border-krishi-dark-border dark:bg-krishi-dark-border/20 dark:hover:bg-krishi-dark-border/20">
                      <SortableHead label={t("admin.colOwner")} sortId="owner" />
                      <SortableHead label={t("admin.colFarmName")} sortId="name" />
                      <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                        {t("admin.colLocation")}
                      </TableHead>
                      <SortableHead label={t("admin.colSize")} sortId="landSize" />
                      <SortableHead label={t("admin.colCreated")} sortId="createdAt" />
                      <SortableHead
                        label={t("admin.colDiseaseReports")}
                        sortId="diseaseReportCount"
                        className="text-right"
                      />
                      <TableHead className="w-10" />
                    </TableRow>
                  </TableHeader>
                  <TableBody className="bg-white dark:bg-krishi-dark-surface">
                    {paged.map((farm, i) => (
                      <TableRow
                        key={farm.id}
                        className={cn(
                          "cursor-pointer border-krishi-mist dark:border-krishi-dark-border",
                          i % 2 === 1 && "bg-krishi-mist/15 dark:bg-krishi-dark-border/10"
                        )}
                        onClick={() => setSelected(farm)}
                      >
                        <TableCell className="font-medium">{farm.ownerName}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-krishi-canopy/10 text-xs font-semibold text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
                              {farm.name.charAt(0)}
                            </div>
                            <span className="font-medium">{farm.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="inline-flex items-center gap-1 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-krishi-leaf" />
                            {farm.location}
                          </span>
                        </TableCell>
                        <TableCell className="font-mono text-sm">
                          {formatNumber(farm.landSize, lang)}{" "}
                          {formatLandUnit(farm.landUnit, t)}
                        </TableCell>
                        <TableCell className="text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
                          {formatShortDate(farm.createdAt, lang)}
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge
                            variant={
                              farm.diseaseReportCount > 0 ? "warning" : "success"
                            }
                          >
                            {formatNumber(farm.diseaseReportCount, lang)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <ChevronRight className="h-4 w-4 text-krishi-ink/30 dark:text-krishi-dark-text/30" />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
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
        <Card className="overflow-hidden shadow-sm">
          <CardHeader className="border-b border-krishi-mist bg-krishi-mist/30 pb-3 dark:border-krishi-dark-border dark:bg-krishi-dark-border/30">
            <CardTitle className="text-base">{t("admin.mapViewTitle")}</CardTitle>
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
                  <button
                    key={farm.id}
                    type="button"
                    onClick={() => setSelected(farm)}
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
                  </button>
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

      <Sheet open={!!selected} onOpenChange={() => setSelected(null)}>
        <SheetContent className="border-krishi-mist bg-white dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
          {selected && (
            <>
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
                    <Sprout className="h-4 w-4" />
                  </div>
                  {selected.name}
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-4">
                <dl className="space-y-3 rounded-xl border border-krishi-mist bg-krishi-mist/20 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-border/20">
                  <DetailRow label={t("admin.colOwner")} value={selected.ownerName} />
                  <DetailRow
                    label={t("admin.colLocation")}
                    value={selected.location}
                    icon={MapPin}
                  />
                  <DetailRow
                    label={t("admin.colSize")}
                    value={`${formatNumber(selected.landSize, lang)} ${formatLandUnit(selected.landUnit, t)}`}
                  />
                  <DetailRow
                    label={t("admin.colCreated")}
                    value={formatShortDate(selected.createdAt, lang)}
                  />
                  <DetailRow
                    label={t("admin.colDiseaseReports")}
                    value={
                      <Badge
                        variant={
                          selected.diseaseReportCount > 0 ? "warning" : "success"
                        }
                      >
                        {formatNumber(selected.diseaseReportCount, lang)}
                      </Badge>
                    }
                  />
                </dl>
                <p className="rounded-xl border border-krishi-sun/30 bg-krishi-sun/10 px-4 py-3 text-xs leading-relaxed text-krishi-soil dark:text-krishi-sun">
                  {t("admin.readOnlyFarm")}
                </p>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}

function DetailRow({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: React.ReactNode;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="flex items-start justify-between gap-4 text-sm">
      <dt className="flex items-center gap-1.5 text-krishi-ink/60 dark:text-krishi-dark-text/60">
        {Icon && <Icon className="h-3.5 w-3.5 text-krishi-leaf" />}
        {label}
      </dt>
      <dd className="text-right font-medium text-krishi-ink dark:text-krishi-dark-text">
        {value}
      </dd>
    </div>
  );
}
