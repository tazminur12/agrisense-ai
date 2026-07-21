"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Tag, Users, Wallet } from "lucide-react";
import { toast } from "sonner";
import {
  getAdminPromoById,
  getRedemptionsForPromo,
  patchPromoCode,
  type AdminPromoCode,
} from "@/components/admin/admin-data";
import { PLAN_LABEL } from "@/components/admin/admin-user-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatLogTimestamp, formatNumber, formatShortDate } from "@/lib/format-date";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

interface AdminPromoCodeDetailPageProps {
  promoId: string;
}

function isExpired(code: AdminPromoCode) {
  return new Date(code.expiresAt) < new Date();
}

export function AdminPromoCodeDetailPage({ promoId }: AdminPromoCodeDetailPageProps) {
  const { lang, t } = useLanguage();
  const [promo, setPromo] = useState<AdminPromoCode | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setPromo(getAdminPromoById(promoId) ?? null);
    setLoaded(true);
  }, [promoId]);

  const redemptions = useMemo(
    () => (promo ? getRedemptionsForPromo(promo.id) : []),
    [promo]
  );

  const totalSaved = useMemo(
    () => redemptions.reduce((s, r) => s + r.amountSaved, 0),
    [redemptions]
  );

  const toggleActive = (active: boolean) => {
    if (!promo) return;
    patchPromoCode(promo.id, { active });
    setPromo((p) => (p ? { ...p, active } : null));
    toast.success(t("admin.promoUpdated"));
  };

  if (!loaded) {
    return (
      <div className="h-48 animate-pulse rounded-2xl bg-krishi-mist dark:bg-krishi-dark-border" />
    );
  }

  if (!promo) {
    return (
      <div className="flex flex-col items-center py-20 text-center">
        <Tag className="mb-3 h-10 w-10 text-krishi-ink/20" />
        <p className="text-lg font-medium">{t("admin.promoNotFound")}</p>
        <Button asChild variant="outline" className="mt-4 gap-2">
          <Link href="/admin/promo-codes">
            <ArrowLeft className="h-4 w-4" />
            {t("admin.promoDetailBack")}
          </Link>
        </Button>
      </div>
    );
  }

  const label = lang === "bn" ? promo.labelBn : promo.labelEn;
  const usagePct = Math.round((promo.uses / promo.maxUses) * 100);
  const expired = isExpired(promo);
  const exhausted = promo.uses >= promo.maxUses;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="w-fit gap-2 text-krishi-ink/70 hover:text-krishi-canopy dark:text-krishi-dark-text/70"
        >
          <Link href="/admin/promo-codes">
            <ArrowLeft className="h-4 w-4" />
            {t("admin.promoDetailBack")}
          </Link>
        </Button>
        <div className="flex items-center gap-3 rounded-xl border border-krishi-mist bg-white px-4 py-2 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
          <span className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {t("admin.promoActiveToggle")}
          </span>
          <Switch
            checked={promo.active}
            onCheckedChange={toggleActive}
            disabled={expired || exhausted}
          />
        </div>
      </div>

      <section className="relative overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-krishi-sun/15 blur-3xl"
          aria-hidden
        />
        <div className="border-b border-krishi-mist/80 bg-krishi-rice/40 px-5 py-3 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40 sm:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-krishi-soil dark:text-krishi-sun">
            <Tag className="h-3.5 w-3.5" />
            {t("admin.promoDetailTitle")}
          </div>
        </div>
        <div className="relative px-5 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="font-mono text-3xl font-bold tracking-wide text-krishi-canopy dark:text-krishi-sprout">
                {promo.code}
              </p>
              <p className="mt-1 text-lg text-krishi-ink/70 dark:text-krishi-dark-text/70">{label}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {expired ? (
                  <Badge variant="danger">{t("admin.promoTabExpired")}</Badge>
                ) : exhausted ? (
                  <Badge variant="warning">{t("admin.promoStatusExhausted")}</Badge>
                ) : promo.active ? (
                  <Badge variant="success">{t("admin.promoTabActive")}</Badge>
                ) : (
                  <Badge variant="secondary">{t("admin.promoTabInactive")}</Badge>
                )}
                <Badge variant="outline">
                  {formatNumber(promo.discount, lang)}% {t("admin.promoOff")}
                </Badge>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-krishi-ink/50">{t("admin.promoUsage")}</p>
              <p className="font-mono text-3xl font-semibold text-krishi-ink dark:text-krishi-dark-text">
                {formatNumber(promo.uses, lang)}
                <span className="text-lg text-krishi-ink/40">
                  /{formatNumber(promo.maxUses, lang)}
                </span>
              </p>
            </div>
          </div>
          <Progress value={usagePct} className="mt-6 h-2.5" />
          <p className="mt-2 text-xs text-krishi-ink/45">
            {formatNumber(usagePct, lang)}% {t("admin.promoUsed")}
          </p>
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard
          icon={Users}
          label={t("admin.promoRedemptions")}
          value={formatNumber(redemptions.length, lang)}
        />
        <MetricCard
          icon={Wallet}
          label={t("admin.promoTotalSaved")}
          value={`৳${formatNumber(totalSaved, lang)}`}
        />
        <MetricCard
          icon={Tag}
          label={t("admin.promoExpires")}
          value={formatShortDate(promo.expiresAt, lang)}
        />
      </div>

      <Tabs defaultValue="usage" className="space-y-4">
        <TabsList className="h-auto w-full justify-start gap-1 rounded-xl bg-krishi-mist/50 p-1 dark:bg-krishi-dark-border/50 sm:w-auto">
          <TabsTrigger value="usage" className="rounded-lg px-4">
            {t("admin.promoUsageHistory")}
          </TabsTrigger>
          <TabsTrigger value="info" className="rounded-lg px-4">
            {t("admin.promoDetailOverview")}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="usage" className="mt-0">
          <Card className="overflow-hidden rounded-2xl border-krishi-mist shadow-sm">
            {redemptions.length === 0 ? (
              <CardContent className="py-12 text-center text-sm text-krishi-ink/50">
                {t("admin.promoNoRedemptions")}
              </CardContent>
            ) : (
              <>
                <div className="space-y-3 p-4 md:hidden">
                  {redemptions.map((r) => (
                    <div
                      key={r.id}
                      className="rounded-xl border border-krishi-mist p-4 dark:border-krishi-dark-border"
                    >
                      <Link
                        href={`/admin/users/${r.userId}`}
                        className="font-semibold text-krishi-canopy dark:text-krishi-sprout"
                      >
                        {r.userName}
                      </Link>
                      <p className="mt-1 text-sm text-krishi-ink/60">
                        {t(PLAN_LABEL[r.plan])} · ৳{formatNumber(r.amountSaved, lang)}
                      </p>
                      <p className="mt-1 text-xs text-krishi-ink/45">
                        {formatRelativeTime(r.redeemedAt, lang)}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="hidden md:block">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-krishi-mist/20 hover:bg-krishi-mist/20">
                        <TableHead>{t("admin.colUser")}</TableHead>
                        <TableHead>{t("admin.colPlan")}</TableHead>
                        <TableHead>{t("admin.promoAmountSaved")}</TableHead>
                        <TableHead className="text-right">{t("admin.colTimestamp")}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {redemptions.map((r) => (
                        <TableRow key={r.id}>
                          <TableCell>
                            <Link
                              href={`/admin/users/${r.userId}`}
                              className="font-medium hover:text-krishi-canopy dark:hover:text-krishi-sprout"
                            >
                              {r.userName}
                            </Link>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">{t(PLAN_LABEL[r.plan])}</Badge>
                          </TableCell>
                          <TableCell className="font-mono">
                            ৳{formatNumber(r.amountSaved, lang)}
                          </TableCell>
                          <TableCell className="text-right text-sm text-krishi-ink/60">
                            {formatLogTimestamp(r.redeemedAt, lang)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </>
            )}
          </Card>
        </TabsContent>

        <TabsContent value="info" className="mt-0">
          <Card className="rounded-2xl border-krishi-mist shadow-sm">
            <CardContent className="grid gap-4 p-6 sm:grid-cols-2">
              <InfoRow label={t("admin.promoCodeLabel")} value={promo.code} mono />
              <InfoRow label={t("admin.promoDiscount")} value={`${formatNumber(promo.discount, lang)}%`} />
              <InfoRow
                label={t("admin.promoMaxUses")}
                value={formatNumber(promo.maxUses, lang)}
              />
              <InfoRow label={t("admin.promoExpires")} value={formatShortDate(promo.expiresAt, lang)} />
              <InfoRow label={t("admin.promoLabelBn")} value={promo.labelBn} />
              <InfoRow label={t("admin.promoLabelEn")} value={promo.labelEn} />
              <InfoRow
                label={t("admin.colCreated")}
                value={formatLogTimestamp(promo.createdAt, lang)}
                className="sm:col-span-2"
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function MetricCard({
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
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-sun/15 text-krishi-soil dark:text-krishi-sun">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">{label}</p>
          <p className="font-mono text-lg font-semibold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function InfoRow({
  label,
  value,
  mono,
  className,
}: {
  label: string;
  value: string;
  mono?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <dt className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">{label}</dt>
      <dd
        className={cn(
          "mt-0.5 text-sm font-medium text-krishi-ink dark:text-krishi-dark-text",
          mono && "font-mono"
        )}
      >
        {value}
      </dd>
    </div>
  );
}
