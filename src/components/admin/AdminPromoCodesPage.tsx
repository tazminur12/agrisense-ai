"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Tag,
  Ticket,
  TrendingUp,
  Zap,
} from "lucide-react";
import { AdminPageHeader, AdminPagination } from "@/components/admin/AdminShared";
import { loadPromoCodes, type AdminPromoCode } from "@/components/admin/admin-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { formatNumber, formatShortDate } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 6;

type QuickTab = "all" | "active" | "inactive" | "expired";

function getPromoStatus(code: AdminPromoCode): QuickTab | "exhausted" {
  if (new Date(code.expiresAt) < new Date()) return "expired";
  if (code.uses >= code.maxUses) return "exhausted";
  return code.active ? "active" : "inactive";
}

export function AdminPromoCodesPage() {
  const { lang, t } = useLanguage();
  const [codes, setCodes] = useState<AdminPromoCode[]>([]);
  const [quickTab, setQuickTab] = useState<QuickTab>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    setCodes(loadPromoCodes());
  }, []);

  const stats = useMemo(() => {
    const active = codes.filter((c) => getPromoStatus(c) === "active").length;
    const totalUses = codes.reduce((s, c) => s + c.uses, 0);
    return { total: codes.length, active, totalUses };
  }, [codes]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return codes
      .filter((c) => {
        const status = getPromoStatus(c);
        const matchTab =
          quickTab === "all" ||
          status === quickTab ||
          (quickTab === "inactive" && (status === "inactive" || status === "exhausted"));
        const matchSearch =
          !q ||
          c.code.toLowerCase().includes(q) ||
          c.labelEn.toLowerCase().includes(q) ||
          c.labelBn.includes(q);
        return matchTab && matchSearch;
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [codes, quickTab, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const quickTabs: { id: QuickTab; label: string; count: number }[] = [
    { id: "all", label: t("admin.filterAll"), count: stats.total },
    { id: "active", label: t("admin.promoTabActive"), count: stats.active },
    {
      id: "inactive",
      label: t("admin.promoTabInactive"),
      count: codes.filter((c) => !c.active || getPromoStatus(c) === "exhausted").length,
    },
    {
      id: "expired",
      label: t("admin.promoTabExpired"),
      count: codes.filter((c) => getPromoStatus(c) === "expired").length,
    },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.navPromoCodes")}
        description={t("admin.promoDesc")}
        action={
          <Button asChild className="gap-2 bg-krishi-canopy">
            <Link href="/admin/promo-codes/create">
              <Plus className="h-4 w-4" />
              {t("admin.promoCreate")}
            </Link>
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <StatMini
          icon={Tag}
          label={t("admin.promoTotalCount")}
          value={formatNumber(stats.total, lang)}
        />
        <StatMini
          icon={Zap}
          label={t("admin.promoActiveCount")}
          value={formatNumber(stats.active, lang)}
        />
        <StatMini
          icon={TrendingUp}
          label={t("admin.promoTotalUses")}
          value={formatNumber(stats.totalUses, lang)}
        />
      </div>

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
                    : "border-krishi-mist bg-white text-krishi-ink/70 dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
                )}
              >
                {tab.label}
                <span className="font-mono text-xs opacity-80">
                  {formatNumber(tab.count, lang)}
                </span>
              </button>
            ))}
          </div>
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40" />
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={t("admin.promoSearch")}
              className="rounded-xl bg-white pl-9 dark:bg-krishi-dark-surface"
            />
          </div>
        </CardHeader>

        <CardContent className="p-4">
          {paged.length === 0 ? (
            <div className="flex flex-col items-center py-16 text-center">
              <Ticket className="mb-3 h-10 w-10 text-krishi-ink/20" />
              <p className="text-sm text-krishi-ink/50">{t("admin.promoNoCodes")}</p>
              <Button asChild className="mt-4 gap-2">
                <Link href="/admin/promo-codes/create">
                  <Plus className="h-4 w-4" />
                  {t("admin.promoCreate")}
                </Link>
              </Button>
            </div>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {paged.map((code) => (
                  <PromoListCard key={code.id} code={code} lang={lang} t={t} />
                ))}
              </div>
              <AdminPagination
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
                label={`${formatNumber(filtered.length, lang)} ${t("admin.promoListed")}`}
              />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function PromoListCard({
  code,
  lang,
  t,
}: {
  code: AdminPromoCode;
  lang: "bn" | "en";
  t: ReturnType<typeof useLanguage>["t"];
}) {
  const label = lang === "bn" ? code.labelBn : code.labelEn;
  const status = getPromoStatus(code);
  const usagePct = Math.round((code.uses / code.maxUses) * 100);

  const statusBadge = () => {
    if (status === "expired") return { variant: "danger" as const, label: t("admin.promoTabExpired") };
    if (status === "exhausted") return { variant: "warning" as const, label: t("admin.promoStatusExhausted") };
    if (status === "active") return { variant: "success" as const, label: t("admin.promoTabActive") };
    return { variant: "secondary" as const, label: t("admin.promoTabInactive") };
  };

  const badge = statusBadge();

  return (
    <Link
      href={`/admin/promo-codes/${code.id}`}
      className="group block overflow-hidden rounded-2xl border border-krishi-mist bg-white shadow-sm transition-all hover:border-krishi-leaf/40 hover:shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
    >
      <div className="border-b border-krishi-mist/80 bg-linear-to-r from-krishi-sun/10 to-krishi-canopy/5 px-4 py-3 dark:border-krishi-dark-border">
        <div className="flex items-start justify-between gap-2">
          <p className="font-mono text-lg font-bold text-krishi-canopy group-hover:text-krishi-leaf dark:text-krishi-sprout">
            {code.code}
          </p>
          <Badge variant={badge.variant}>{badge.label}</Badge>
        </div>
        <p className="mt-0.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">{label}</p>
      </div>
      <div className="p-4">
        <p className="font-mono text-2xl font-semibold text-krishi-ink dark:text-krishi-dark-text">
          {formatNumber(code.discount, lang)}%
          <span className="ml-1 text-sm font-normal text-krishi-ink/50">{t("admin.promoOff")}</span>
        </p>
        <div className="mt-3">
          <div className="mb-1 flex justify-between text-xs text-krishi-ink/50">
            <span>
              {formatNumber(code.uses, lang)}/{formatNumber(code.maxUses, lang)} {t("admin.uses")}
            </span>
            <span>{formatNumber(usagePct, lang)}%</span>
          </div>
          <Progress value={usagePct} className="h-2" />
        </div>
        <p className="mt-3 text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45">
          {t("admin.promoExpires")}: {formatShortDate(code.expiresAt, lang)}
        </p>
      </div>
    </Link>
  );
}

function StatMini({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <Card className="rounded-2xl border-krishi-mist shadow-sm">
      <CardContent className="flex items-center gap-3 p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">{label}</p>
          <p className="font-mono text-xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
            {value}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
