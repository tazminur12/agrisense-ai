"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  MoreHorizontal,
  Download,
  UserX,
  Users,
  UserCheck,
  UserPlus,
  Crown,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
} from "lucide-react";
import { toast } from "sonner";
import {
  AdminPageHeader,
  AdminPagination,
  exportToCsv,
} from "@/components/admin/AdminShared";
import { AdminCreateUserDialog } from "@/components/admin/AdminCreateUserDialog";
import { AdminUserListCard } from "@/components/admin/AdminUserListCard";
import type { AdminUser } from "@/components/admin/admin-data";
import {
  PLAN_LABEL,
  PLAN_VARIANT,
  resolveRoleLabelKey,
} from "@/components/admin/admin-user-ui";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  bulkAdminUsersApi,
  deleteAdminUserApi,
  fetchAdminUsers,
  patchAdminUserApi,
} from "@/lib/admin/users-api";
import type { AdminUserDto } from "@/lib/db/admin-users";
import { formatNumber } from "@/lib/format-date";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import type { SubscriptionPlan } from "@/types/admin";

const PAGE_SIZE = 6;

type QuickTab = "all" | "active" | "suspended" | "paid";

export function AdminUsersPage() {
  const { lang, t } = useLanguage();
  const searchParams = useSearchParams();
  const roleFromQuery = searchParams.get("role") ?? "all";
  const [users, setUsers] = useState<AdminUserDto[]>([]);
  const [total, setTotal] = useState(0);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    suspended: 0,
    paid: 0,
  });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [quickTab, setQuickTab] = useState<QuickTab>("all");
  const [roleFilter, setRoleFilter] = useState(roleFromQuery);
  const [planFilter, setPlanFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [deleteUser, setDeleteUser] = useState<AdminUserDto | null>(null);
  const [planUser, setPlanUser] = useState<AdminUserDto | null>(null);
  const [newPlan, setNewPlan] = useState<SubscriptionPlan>("pro");
  const [createOpen, setCreateOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setRoleFilter(roleFromQuery);
    setPage(1);
  }, [roleFromQuery]);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [search]);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const result = await fetchAdminUsers({
        q: debouncedSearch || undefined,
        role: roleFilter,
        plan: planFilter,
        tab: quickTab,
        page,
        pageSize: PAGE_SIZE,
      });
      setUsers(result.users);
      setTotal(result.total);
      setStats(result.stats);
    } catch {
      toast.error(t("auth.toastError"));
      setUsers([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, roleFilter, planFilter, quickTab, page, t]);

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selected.size === users.length) setSelected(new Set());
    else setSelected(new Set(users.map((u) => u.id)));
  };

  const suspendUser = async (id: string) => {
    setBusy(true);
    try {
      await patchAdminUserApi(id, { status: "suspended" });
      toast.success(t("admin.userSuspended"));
      await loadUsers();
    } catch {
      toast.error(t("auth.toastError"));
    } finally {
      setBusy(false);
    }
  };

  const reactivateUser = async (id: string) => {
    setBusy(true);
    try {
      await patchAdminUserApi(id, { status: "active" });
      toast.success(t("admin.userReactivated"));
      await loadUsers();
    } catch {
      toast.error(t("auth.toastError"));
    } finally {
      setBusy(false);
    }
  };

  const confirmPlanChange = async () => {
    if (!planUser) return;
    setBusy(true);
    try {
      await patchAdminUserApi(planUser.id, { plan: newPlan });
      setPlanUser(null);
      toast.success(t("admin.planChanged"));
      await loadUsers();
    } catch {
      toast.error(t("auth.toastError"));
    } finally {
      setBusy(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteUser) return;
    setBusy(true);
    try {
      await deleteAdminUserApi(deleteUser.id);
      setDeleteUser(null);
      toast.success(t("admin.userDeleted"));
      await loadUsers();
    } catch {
      toast.error(t("auth.toastError"));
    } finally {
      setBusy(false);
    }
  };

  const bulkSuspend = async () => {
    if (selected.size === 0) return;
    setBusy(true);
    try {
      await bulkAdminUsersApi("suspend", Array.from(selected));
      setSelected(new Set());
      toast.success(t("admin.bulkSuspended"));
      await loadUsers();
    } catch {
      toast.error(t("auth.toastError"));
    } finally {
      setBusy(false);
    }
  };

  const handleExport = async () => {
    try {
      const result = await fetchAdminUsers({
        q: debouncedSearch || undefined,
        role: roleFilter,
        plan: planFilter,
        tab: quickTab,
        page: 1,
        pageSize: 50,
      });
      exportToCsv(
        "users.csv",
        ["Name", "Email", "Phone", "Role", "Plan", "Status", "District"],
        result.users.map((u) => [
          u.name,
          u.email,
          u.phone,
          u.role,
          u.plan,
          u.status,
          u.districtEn,
        ])
      );
    } catch {
      toast.error(t("auth.toastError"));
    }
  };

  const openPlanDialog = (user: AdminUserDto | AdminUser) => {
    setPlanUser(user as AdminUserDto);
    setNewPlan(user.plan === "free" ? "pro" : user.plan);
  };

  const quickTabs: { id: QuickTab; label: string; count: number }[] = [
    { id: "all", label: t("admin.filterAll"), count: stats.total },
    { id: "active", label: t("admin.tabActive"), count: stats.active },
    { id: "suspended", label: t("admin.tabSuspended"), count: stats.suspended },
    { id: "paid", label: t("admin.tabPaid"), count: stats.paid },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.navUsers")}
        description={t("admin.usersDesc")}
        action={
          <div className="flex flex-wrap gap-2">
            {selected.size > 0 && (
              <Button
                size="sm"
                variant="outline"
                className="gap-2 border-krishi-danger/40 text-krishi-danger"
                onClick={() => void bulkSuspend()}
                disabled={busy}
              >
                <UserX className="h-4 w-4" />
                {t("admin.bulkSuspend")} ({formatNumber(selected.size, lang)})
              </Button>
            )}
            <Button
              size="sm"
              variant="outline"
              className="gap-2"
              onClick={() => void handleExport()}
            >
              <Download className="h-4 w-4" />
              {t("admin.export")}
            </Button>
            <Button
              size="sm"
              className="gap-2 bg-krishi-canopy hover:bg-krishi-leaf"
              onClick={() => setCreateOpen(true)}
            >
              <UserPlus className="h-4 w-4" />
              {t("admin.createUser")}
            </Button>
          </div>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatMini
          icon={Users}
          label={t("admin.totalUsers")}
          value={formatNumber(stats.total, lang)}
          accent="bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
        />
        <StatMini
          icon={UserCheck}
          label={t("admin.activeUsersCount")}
          value={formatNumber(stats.active, lang)}
          accent="bg-krishi-sprout/20 text-krishi-canopy dark:text-krishi-sprout"
        />
        <StatMini
          icon={UserX}
          label={t("admin.suspendedUsersCount")}
          value={formatNumber(stats.suspended, lang)}
          accent="bg-krishi-danger/10 text-krishi-danger"
        />
        <StatMini
          icon={Crown}
          label={t("admin.paidUsersCount")}
          value={formatNumber(stats.paid, lang)}
          accent="bg-krishi-sun/20 text-krishi-soil"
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
                  setSelected(new Set());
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
                placeholder={t("admin.searchUsers")}
                className="rounded-xl bg-white pl-9 dark:bg-krishi-dark-surface"
              />
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Select
                value={roleFilter}
                onValueChange={(v) => {
                  setRoleFilter(v);
                  setPage(1);
                }}
              >
                <SelectTrigger className="rounded-xl bg-white sm:w-36 dark:bg-krishi-dark-surface">
                  <SelectValue placeholder={t("admin.filterRole")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("admin.filterAll")}</SelectItem>
                  <SelectItem value="farmer">{t("admin.roleFarmer")}</SelectItem>
                  <SelectItem value="farm_owner">{t("admin.roleFarmOwner")}</SelectItem>
                  <SelectItem value="buyer">{t("admin.roleBuyer")}</SelectItem>
                  <SelectItem value="expert">{t("admin.roleExpert")}</SelectItem>
                  <SelectItem value="company">{t("admin.roleCompany")}</SelectItem>
                </SelectContent>
              </Select>
              <Select
                value={planFilter}
                onValueChange={(v) => {
                  setPlanFilter(v);
                  setPage(1);
                }}
              >
                <SelectTrigger className="rounded-xl bg-white sm:w-32 dark:bg-krishi-dark-surface">
                  <SelectValue placeholder={t("admin.filterPlan")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("admin.filterAll")}</SelectItem>
                  <SelectItem value="free">{t("admin.planFree")}</SelectItem>
                  <SelectItem value="pro">{t("admin.planPro")}</SelectItem>
                  <SelectItem value="enterprise">{t("admin.planEnterprise")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {formatNumber(total, lang)} {t("admin.usersListed")}
          </p>
        </CardHeader>

        <CardContent className="p-0">
          {loading ? (
            <div className="space-y-3 p-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-16 animate-pulse rounded-xl bg-krishi-mist/60 dark:bg-krishi-dark-border/50"
                />
              ))}
            </div>
          ) : users.length === 0 ? (
            <EmptyState message={t("admin.noUsersFound")} />
          ) : (
            <>
              <div className="grid gap-3 p-4 md:hidden">
                {users.map((user) => (
                  <AdminUserListCard
                    key={user.id}
                    user={user as AdminUser}
                    selected={selected.has(user.id)}
                    onToggleSelect={toggleSelect}
                    onSuspend={(id) => void suspendUser(id)}
                    onReactivate={(id) => void reactivateUser(id)}
                    onChangePlan={openPlanDialog}
                    onDelete={(u) => setDeleteUser(u as AdminUserDto)}
                  />
                ))}
              </div>

              <div className="hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow className="border-krishi-mist bg-krishi-mist/20 hover:bg-krishi-mist/20 dark:border-krishi-dark-border dark:bg-krishi-dark-border/20">
                      <TableHead className="w-10">
                        <Checkbox
                          checked={users.length > 0 && selected.size === users.length}
                          onCheckedChange={toggleAll}
                        />
                      </TableHead>
                      <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                        {t("admin.colUser")}
                      </TableHead>
                      <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                        {t("admin.colContact")}
                      </TableHead>
                      <TableHead className="hidden font-semibold text-krishi-ink/70 lg:table-cell dark:text-krishi-dark-text/70">
                        {t("admin.colDistrict")}
                      </TableHead>
                      <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                        {t("admin.colRole")}
                      </TableHead>
                      <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                        {t("admin.colPlan")}
                      </TableHead>
                      <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                        {t("admin.colStatus")}
                      </TableHead>
                      <TableHead className="hidden font-semibold text-krishi-ink/70 xl:table-cell dark:text-krishi-dark-text/70">
                        {t("admin.colLastActive")}
                      </TableHead>
                      <TableHead className="w-20" />
                    </TableRow>
                  </TableHeader>
                  <TableBody className="bg-white dark:bg-krishi-dark-surface">
                    {users.map((user, i) => (
                      <TableRow
                        key={user.id}
                        className={cn(
                          "group border-krishi-mist transition-colors hover:bg-krishi-mist/25 dark:border-krishi-dark-border dark:hover:bg-krishi-dark-border/20",
                          i % 2 === 1 && "bg-krishi-mist/15 dark:bg-krishi-dark-border/10",
                          user.status === "suspended" && "opacity-75"
                        )}
                      >
                        <TableCell>
                          <Checkbox
                            checked={selected.has(user.id)}
                            onCheckedChange={() => toggleSelect(user.id)}
                          />
                        </TableCell>
                        <TableCell>
                          <Link
                            href={`/admin/users/${user.id}`}
                            className="flex items-center gap-3"
                          >
                            <Avatar className="h-9 w-9">
                              <AvatarFallback
                                className={cn(
                                  "text-xs font-semibold",
                                  user.status === "active"
                                    ? "bg-krishi-leaf/20 text-krishi-canopy dark:text-krishi-sprout"
                                    : "bg-krishi-mist text-krishi-ink/50 dark:bg-krishi-dark-border"
                                )}
                              >
                                {user.avatarInitials}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium transition-colors group-hover:text-krishi-canopy dark:group-hover:text-krishi-sprout">
                                {user.name}
                              </p>
                              <code className="text-[10px] text-krishi-ink/40 dark:text-krishi-dark-text/40">
                                {user.id}
                              </code>
                            </div>
                          </Link>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-0.5 text-sm">
                            <p className="flex items-center gap-1.5 text-krishi-ink/80 dark:text-krishi-dark-text/80">
                              <Mail className="h-3.5 w-3.5 shrink-0 text-krishi-ink/40" />
                              <span className="max-w-[180px] truncate">{user.email}</span>
                            </p>
                            <p className="flex items-center gap-1.5 font-mono text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                              <Phone className="h-3.5 w-3.5 shrink-0 text-krishi-ink/40" />
                              {user.phone}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell">
                          <span className="inline-flex items-center gap-1.5 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-krishi-ink/35" />
                            {lang === "bn" ? user.districtBn : user.districtEn}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">
                            {(() => {
                              const key = resolveRoleLabelKey(user.role);
                              return key ? t(key) : user.role;
                            })()}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={PLAN_VARIANT[user.plan]}>
                            {t(PLAN_LABEL[user.plan])}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={user.status === "active" ? "success" : "danger"}
                          >
                            {user.status === "active"
                              ? t("admin.statusActive")
                              : t("admin.statusSuspended")}
                          </Badge>
                        </TableCell>
                        <TableCell className="hidden text-sm text-krishi-ink/60 xl:table-cell dark:text-krishi-dark-text/60">
                          {formatRelativeTime(user.lastActiveAt, lang)}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              asChild
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-krishi-canopy opacity-0 transition-opacity group-hover:opacity-100 dark:text-krishi-sprout"
                            >
                              <Link
                                href={`/admin/users/${user.id}`}
                                aria-label={t("admin.viewDetails")}
                              >
                                <ChevronRight className="h-4 w-4" />
                              </Link>
                            </Button>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem asChild>
                                  <Link href={`/admin/users/${user.id}`}>
                                    {t("admin.viewDetails")}
                                  </Link>
                                </DropdownMenuItem>
                                {user.status === "active" ? (
                                  <DropdownMenuItem
                                    disabled={busy}
                                    onClick={() => void suspendUser(user.id)}
                                  >
                                    {t("admin.suspend")}
                                  </DropdownMenuItem>
                                ) : (
                                  <DropdownMenuItem
                                    disabled={busy}
                                    onClick={() => void reactivateUser(user.id)}
                                  >
                                    {t("admin.reactivateUser")}
                                  </DropdownMenuItem>
                                )}
                                <DropdownMenuItem onClick={() => openPlanDialog(user)}>
                                  {t("admin.changePlan")}
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  className="text-krishi-danger"
                                  onClick={() => setDeleteUser(user)}
                                >
                                  {t("admin.delete")}
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </>
          )}

          {!loading && total > 0 && (
            <div className="border-t border-krishi-mist px-4 dark:border-krishi-dark-border">
              <AdminPagination
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
                label={`${formatNumber(total, lang)} ${t("admin.usersCount")}`}
              />
            </div>
          )}
        </CardContent>
      </Card>

      <AdminCreateUserDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        onCreated={() => {
          setPage(1);
          void loadUsers();
        }}
      />

      <Dialog open={!!planUser} onOpenChange={() => setPlanUser(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("admin.changePlan")}</DialogTitle>
            <DialogDescription>{planUser?.name}</DialogDescription>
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
            <Button variant="outline" onClick={() => setPlanUser(null)}>
              {t("common.cancel")}
            </Button>
            <Button disabled={busy} onClick={() => void confirmPlanChange()}>
              {t("common.save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!deleteUser} onOpenChange={() => setDeleteUser(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("admin.confirmDelete")}</DialogTitle>
            <DialogDescription>{deleteUser?.name}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteUser(null)}>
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
      <Users className="mb-3 h-10 w-10 text-krishi-ink/20 dark:text-krishi-dark-text/20" />
      <p className="text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
        {message}
      </p>
    </div>
  );
}
