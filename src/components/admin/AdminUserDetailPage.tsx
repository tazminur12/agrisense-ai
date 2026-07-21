"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Brain,
  CreditCard,
  LifeBuoy,
  LogIn,
  Mail,
  MapPin,
  Phone,
  Scan,
  ShoppingBag,
  Sprout,
  Ticket,
  Trash2,
  UserCheck,
  UserX,
} from "lucide-react";
import { toast } from "sonner";
import {
  PLAN_LABEL,
  PLAN_VARIANT,
  resolveRoleLabelKey,
} from "@/components/admin/admin-user-ui";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  deleteAdminUserApi,
  fetchAdminUserDetail,
  patchAdminUserApi,
} from "@/lib/admin/users-api";
import type {
  AdminUserActivityDto,
  AdminUserDto,
  AdminUserFarmDto,
} from "@/lib/db/admin-users";
import {
  formatLogTimestamp,
  formatNumber,
  formatShortDate,
} from "@/lib/format-date";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import type { SubscriptionPlan } from "@/types/admin";

const ACTIVITY_ICON: Record<
  AdminUserActivityDto["type"],
  React.ComponentType<{ className?: string }>
> = {
  login: LogIn,
  disease: Scan,
  listing: ShoppingBag,
  ticket: Ticket,
  payment: CreditCard,
};

interface AdminUserDetailPageProps {
  userId: string;
}

export function AdminUserDetailPage({ userId }: AdminUserDetailPageProps) {
  const router = useRouter();
  const { lang, t } = useLanguage();
  const [user, setUser] = useState<AdminUserDto | null>(null);
  const [farms, setFarms] = useState<AdminUserFarmDto[]>([]);
  const [activities, setActivities] = useState<AdminUserActivityDto[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [planOpen, setPlanOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [newPlan, setNewPlan] = useState<SubscriptionPlan>("pro");

  const loadDetail = useCallback(async () => {
    setLoaded(false);
    try {
      const data = await fetchAdminUserDetail(userId);
      setUser(data.user);
      setFarms(data.farms);
      setActivities(data.activities);
      setNewPlan(data.user.plan === "free" ? "pro" : data.user.plan);
    } catch {
      setUser(null);
      setFarms([]);
      setActivities([]);
    } finally {
      setLoaded(true);
    }
  }, [userId]);

  useEffect(() => {
    void loadDetail();
  }, [loadDetail]);

  const handleSuspend = async () => {
    if (!user) return;
    setBusy(true);
    try {
      const updated = await patchAdminUserApi(user.id, { status: "suspended" });
      setUser(updated);
      toast.success(t("admin.userSuspended"));
    } catch {
      toast.error(t("auth.toastError"));
    } finally {
      setBusy(false);
    }
  };

  const handleReactivate = async () => {
    if (!user) return;
    setBusy(true);
    try {
      const updated = await patchAdminUserApi(user.id, { status: "active" });
      setUser(updated);
      toast.success(t("admin.userReactivated"));
    } catch {
      toast.error(t("auth.toastError"));
    } finally {
      setBusy(false);
    }
  };

  const confirmPlanChange = async () => {
    if (!user) return;
    setBusy(true);
    try {
      const updated = await patchAdminUserApi(user.id, { plan: newPlan });
      setUser(updated);
      setPlanOpen(false);
      toast.success(t("admin.planChanged"));
    } catch {
      toast.error(t("auth.toastError"));
    } finally {
      setBusy(false);
    }
  };

  const confirmDelete = async () => {
    if (!user) return;
    setBusy(true);
    try {
      await deleteAdminUserApi(user.id);
      toast.success(t("admin.userDeleted"));
      router.push("/admin/users");
    } catch {
      toast.error(t("auth.toastError"));
      setBusy(false);
    }
  };

  if (!loaded) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-krishi-mist dark:bg-krishi-dark-border" />
        <div className="h-48 animate-pulse rounded-2xl bg-krishi-mist dark:bg-krishi-dark-border" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-krishi-mist bg-white py-20 text-center dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <p className="text-lg font-medium text-krishi-ink dark:text-krishi-dark-text">
          {t("admin.userNotFound")}
        </p>
        <Button asChild variant="outline" className="mt-4 gap-2">
          <Link href="/admin/users">
            <ArrowLeft className="h-4 w-4" />
            {t("admin.userDetailBack")}
          </Link>
        </Button>
      </div>
    );
  }

  const district = lang === "bn" ? user.districtBn : user.districtEn;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="w-fit gap-2 text-krishi-ink/70 hover:text-krishi-canopy dark:text-krishi-dark-text/70 dark:hover:text-krishi-sprout"
        >
          <Link href="/admin/users">
            <ArrowLeft className="h-4 w-4" />
            {t("admin.userDetailBack")}
          </Link>
        </Button>

        <div className="flex flex-wrap gap-2">
          {user.status === "active" ? (
            <Button
              size="sm"
              variant="outline"
              className="gap-2 border-krishi-danger/40 text-krishi-danger"
              disabled={busy}
              onClick={() => void handleSuspend()}
            >
              <UserX className="h-4 w-4" />
              {t("admin.suspend")}
            </Button>
          ) : (
            <Button
              size="sm"
              variant="outline"
              className="gap-2"
              disabled={busy}
              onClick={() => void handleReactivate()}
            >
              <UserCheck className="h-4 w-4" />
              {t("admin.reactivateUser")}
            </Button>
          )}
          <Button size="sm" variant="outline" onClick={() => setPlanOpen(true)}>
            {t("admin.changePlan")}
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="gap-2 border-krishi-danger/40 text-krishi-danger"
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2 className="h-4 w-4" />
            {t("admin.delete")}
          </Button>
        </div>
      </div>

      <section className="relative overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-krishi-sprout/15 blur-3xl dark:bg-krishi-leaf/10"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-20 -left-12 h-40 w-40 rounded-full bg-krishi-sun/10 blur-3xl"
          aria-hidden
        />

        <div className="relative px-5 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
            <Avatar className="h-20 w-20 border-2 border-krishi-mist dark:border-krishi-dark-border">
              <AvatarFallback
                className={cn(
                  "text-2xl font-semibold",
                  user.status === "active"
                    ? "bg-krishi-leaf/20 text-krishi-canopy dark:text-krishi-sprout"
                    : "bg-krishi-mist text-krishi-ink/50 dark:bg-krishi-dark-border"
                )}
              >
                {user.avatarInitials}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-krishi-canopy dark:text-krishi-sprout">
                {t("admin.userDetailTitle")}
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text md:text-3xl">
                {user.name}
              </h1>
              <p className="mt-1 font-mono text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45">
                {t("admin.userIdLabel")}: {user.id}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge variant="secondary">
                  {(() => {
                    const key = resolveRoleLabelKey(user.role);
                    return key ? t(key) : user.role;
                  })()}
                </Badge>
                <Badge variant={PLAN_VARIANT[user.plan]}>
                  {t(PLAN_LABEL[user.plan])}
                </Badge>
                <Badge variant={user.status === "active" ? "success" : "danger"}>
                  {user.status === "active"
                    ? t("admin.statusActive")
                    : t("admin.statusSuspended")}
                </Badge>
              </div>
              <p className="mt-3 flex items-center gap-2 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                <MapPin className="h-4 w-4 shrink-0" />
                {district}
                <span className="text-krishi-ink/25 dark:text-krishi-dark-text/25">·</span>
                {t("admin.userLastActive")}: {formatRelativeTime(user.lastActiveAt, lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          icon={Sprout}
          label={t("admin.userFarms")}
          value={formatNumber(user.farmCount, lang)}
          accent="bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
        />
        <MetricCard
          icon={LifeBuoy}
          label={t("admin.userTickets")}
          value={formatNumber(user.ticketCount, lang)}
          accent="bg-krishi-sun/15 text-krishi-soil dark:text-krishi-sun"
        />
        <MetricCard
          icon={Brain}
          label={t("admin.userAiDetections")}
          value={formatNumber(user.aiDetectionsUsed, lang)}
          accent="bg-krishi-sprout/20 text-krishi-canopy dark:text-krishi-sprout"
        />
        <MetricCard
          icon={ShoppingBag}
          label={t("admin.userMarketplaceOrders")}
          value={formatNumber(user.marketplaceOrders, lang)}
          accent="bg-krishi-leaf/15 text-krishi-leaf"
        />
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="h-auto w-full justify-start gap-1 rounded-xl bg-krishi-mist/50 p-1 dark:bg-krishi-dark-border/50 sm:w-auto">
          <TabsTrigger value="overview" className="rounded-lg px-4">
            {t("admin.userDetailOverview")}
          </TabsTrigger>
          <TabsTrigger value="activity" className="rounded-lg px-4">
            {t("admin.userDetailActivity")}
          </TabsTrigger>
          <TabsTrigger value="farms" className="rounded-lg px-4">
            {t("admin.userDetailFarmsTab")}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-0 space-y-4">
          <section className="rounded-2xl border border-krishi-mist bg-white p-5 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-6">
            <h2 className="text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
              {t("admin.userAccountInfo")}
            </h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <InfoRow icon={Mail} label={t("auth.email")} value={user.email} />
              <InfoRow icon={Phone} label={t("auth.phone")} value={user.phone} />
              <InfoRow icon={MapPin} label={t("admin.colDistrict")} value={district} />
              <InfoRow
                label={t("admin.colJoined")}
                value={formatLogTimestamp(user.joinedAt, lang)}
              />
              <InfoRow
                label={t("admin.userLastActive")}
                value={formatRelativeTime(user.lastActiveAt, lang)}
              />
              <InfoRow
                label={t("admin.colPlan")}
                value={t(PLAN_LABEL[user.plan])}
              />
            </dl>
          </section>
        </TabsContent>

        <TabsContent value="activity" className="mt-0">
          <section className="rounded-2xl border border-krishi-mist bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
            {activities.length === 0 ? (
              <p className="p-8 text-center text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
                {t("admin.noActivity")}
              </p>
            ) : (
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
            )}
          </section>
        </TabsContent>

        <TabsContent value="farms" className="mt-0">
          <section className="rounded-2xl border border-krishi-mist bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
            {farms.length === 0 ? (
              <p className="p-8 text-center text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
                {t("admin.noFarmsForUser")}
              </p>
            ) : (
              <ul className="divide-y divide-krishi-mist dark:divide-krishi-dark-border">
                {farms.map((farm) => (
                  <li
                    key={farm.id}
                    className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                  >
                    <div>
                      <p className="font-medium text-krishi-ink dark:text-krishi-dark-text">
                        {farm.name}
                      </p>
                      <p className="mt-0.5 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                        {farm.location}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <Badge variant="secondary">
                        {formatNumber(farm.landSize, lang)} {farm.landUnit}
                      </Badge>
                      {farm.diseaseReportCount > 0 && (
                        <Badge variant="danger">
                          {formatNumber(farm.diseaseReportCount, lang)}{" "}
                          {t("admin.colDiseaseReports")}
                        </Badge>
                      )}
                      <span className="text-krishi-ink/45 dark:text-krishi-dark-text/45">
                        {formatShortDate(farm.createdAt, lang)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </TabsContent>
      </Tabs>

      <Dialog open={planOpen} onOpenChange={setPlanOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("admin.changePlan")}</DialogTitle>
            <DialogDescription>{user.name}</DialogDescription>
          </DialogHeader>
          <Select
            value={newPlan}
            onValueChange={(v) => setNewPlan(v as SubscriptionPlan)}
          >
            <SelectTrigger className="bg-white dark:bg-krishi-dark-surface">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="free">{t("admin.planFree")}</SelectItem>
              <SelectItem value="pro">{t("admin.planPro")}</SelectItem>
              <SelectItem value="enterprise">{t("admin.planEnterprise")}</SelectItem>
            </SelectContent>
          </Select>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPlanOpen(false)}>
              {t("common.cancel")}
            </Button>
            <Button disabled={busy} onClick={() => void confirmPlanChange()}>
              {t("common.save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("admin.confirmDelete")}</DialogTitle>
            <DialogDescription>{user.name}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              {t("common.cancel")}
            </Button>
            <Button
              className="bg-krishi-danger"
              disabled={busy}
              onClick={() => void confirmDelete()}
            >
              {t("admin.delete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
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
        <div>
          <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {label}
          </p>
          <p className="font-mono text-xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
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
  value: string;
}) {
  return (
    <div className="flex gap-3">
      {Icon && (
        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-krishi-ink/40 dark:text-krishi-dark-text/40" />
      )}
      <div className={cn(!Icon && "sm:pl-0")}>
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
