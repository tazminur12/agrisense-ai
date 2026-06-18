"use client";

import { useMemo, useState } from "react";
import {
  Search,
  MoreHorizontal,
  Download,
  UserX,
  Users,
  UserCheck,
  Crown,
  ChevronRight,
  Mail,
  Phone,
  Sprout,
  LifeBuoy,
} from "lucide-react";
import { toast } from "sonner";
import {
  AdminPageHeader,
  AdminPagination,
  exportToCsv,
} from "@/components/admin/AdminShared";
import { adminUsers, type AdminUser } from "@/components/admin/admin-data";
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
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatLogTimestamp, formatNumber, formatShortDate } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import type { PlatformRole, SubscriptionPlan, UserStatus } from "@/types/admin";
import type { TranslationKey } from "@/lib/translations";

const PAGE_SIZE = 6;

const PLAN_LABEL: Record<
  SubscriptionPlan,
  "admin.planFree" | "admin.planPro" | "admin.planEnterprise"
> = {
  free: "admin.planFree",
  pro: "admin.planPro",
  enterprise: "admin.planEnterprise",
};

const ROLE_KEYS: Record<PlatformRole, TranslationKey> = {
  farmer: "admin.roleFarmer",
  farm_owner: "admin.roleFarmOwner",
  buyer: "admin.roleBuyer",
  expert: "admin.roleExpert",
  company: "admin.roleCompany",
  super_admin: "admin.roleSuperAdmin",
  agriculture_officer: "admin.roleAgricultureOfficer",
};

const PLAN_VARIANT: Record<SubscriptionPlan, "secondary" | "default" | "warning"> = {
  free: "secondary",
  pro: "default",
  enterprise: "warning",
};

export function AdminUsersPage() {
  const { lang, t } = useLanguage();
  const [users, setUsers] = useState(adminUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [planFilter, setPlanFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [detailUser, setDetailUser] = useState<AdminUser | null>(null);
  const [deleteUser, setDeleteUser] = useState<AdminUser | null>(null);
  const [planUser, setPlanUser] = useState<AdminUser | null>(null);
  const [newPlan, setNewPlan] = useState<SubscriptionPlan>("pro");

  const stats = useMemo(
    () => ({
      total: users.length,
      active: users.filter((u) => u.status === "active").length,
      suspended: users.filter((u) => u.status === "suspended").length,
      pro: users.filter((u) => u.plan === "pro" || u.plan === "enterprise").length,
    }),
    [users]
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return users
      .filter((u) => {
        const matchSearch =
          !q ||
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          u.phone.includes(q);
        const matchRole = roleFilter === "all" || u.role === roleFilter;
        const matchPlan = planFilter === "all" || u.plan === planFilter;
        const matchStatus = statusFilter === "all" || u.status === statusFilter;
        return matchSearch && matchRole && matchPlan && matchStatus;
      })
      .sort(
        (a, b) =>
          new Date(b.joinedAt).getTime() - new Date(a.joinedAt).getTime()
      );
  }, [users, search, roleFilter, planFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selected.size === paged.length) setSelected(new Set());
    else setSelected(new Set(paged.map((u) => u.id)));
  };

  const updateUser = (id: string, patch: Partial<AdminUser>) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...patch } : u))
    );
    if (detailUser?.id === id) {
      setDetailUser((d) => (d ? { ...d, ...patch } : null));
    }
  };

  const suspendUser = (id: string) => {
    updateUser(id, { status: "suspended" });
    toast.success(t("admin.userSuspended"));
  };

  const reactivateUser = (id: string) => {
    updateUser(id, { status: "active" });
    toast.success(t("admin.userReactivated"));
  };

  const confirmPlanChange = () => {
    if (!planUser) return;
    updateUser(planUser.id, { plan: newPlan });
    setPlanUser(null);
    toast.success(t("admin.planChanged"));
  };

  const confirmDelete = () => {
    if (!deleteUser) return;
    setUsers((prev) => prev.filter((u) => u.id !== deleteUser.id));
    if (detailUser?.id === deleteUser.id) setDetailUser(null);
    setDeleteUser(null);
    toast.success(t("admin.userDeleted"));
  };

  const bulkSuspend = () => {
    setUsers((prev) =>
      prev.map((u) =>
        selected.has(u.id) ? { ...u, status: "suspended" as UserStatus } : u
      )
    );
    setSelected(new Set());
    toast.success(t("admin.bulkSuspended"));
  };

  const handleExport = () => {
    exportToCsv(
      "users.csv",
      ["Name", "Email", "Phone", "Role", "Plan", "Status"],
      filtered.map((u) => [
        u.name,
        u.email,
        u.phone,
        u.role,
        u.plan,
        u.status,
      ])
    );
  };

  const openPlanDialog = (user: AdminUser) => {
    setPlanUser(user);
    setNewPlan(user.plan === "free" ? "pro" : user.plan);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.navUsers")}
        description={t("admin.usersDesc")}
        action={
          <div className="flex gap-2">
            {selected.size > 0 && (
              <Button
                size="sm"
                variant="outline"
                className="gap-2 border-krishi-danger/40 text-krishi-danger"
                onClick={bulkSuspend}
              >
                <UserX className="h-4 w-4" />
                {t("admin.bulkSuspend")} ({formatNumber(selected.size, lang)})
              </Button>
            )}
            <Button size="sm" variant="outline" className="gap-2" onClick={handleExport}>
              <Download className="h-4 w-4" />
              {t("admin.export")}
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
          value={formatNumber(stats.pro, lang)}
          accent="bg-krishi-sun/20 text-krishi-soil"
        />
      </div>

      <Card className="overflow-hidden shadow-sm">
        <CardHeader className="border-b border-krishi-mist bg-krishi-mist/30 pb-4 dark:border-krishi-dark-border dark:bg-krishi-dark-border/30">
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
                className="bg-white pl-9 dark:bg-krishi-dark-surface"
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
                <SelectTrigger className="bg-white sm:w-36 dark:bg-krishi-dark-surface">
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
                <SelectTrigger className="bg-white sm:w-32 dark:bg-krishi-dark-surface">
                  <SelectValue placeholder={t("admin.filterPlan")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("admin.filterAll")}</SelectItem>
                  <SelectItem value="free">{t("admin.planFree")}</SelectItem>
                  <SelectItem value="pro">{t("admin.planPro")}</SelectItem>
                  <SelectItem value="enterprise">{t("admin.planEnterprise")}</SelectItem>
                </SelectContent>
              </Select>
              <Select
                value={statusFilter}
                onValueChange={(v) => {
                  setStatusFilter(v);
                  setPage(1);
                }}
              >
                <SelectTrigger className="bg-white sm:w-32 dark:bg-krishi-dark-surface">
                  <SelectValue placeholder={t("admin.filterStatus")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("admin.filterAll")}</SelectItem>
                  <SelectItem value="active">{t("admin.statusActive")}</SelectItem>
                  <SelectItem value="suspended">{t("admin.statusSuspended")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {formatNumber(filtered.length, lang)} {t("admin.usersListed")}
          </p>
        </CardHeader>

        <CardContent className="p-0">
          {paged.length === 0 ? (
            <EmptyState message={t("admin.noUsersFound")} />
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="border-krishi-mist bg-krishi-mist/20 hover:bg-krishi-mist/20 dark:border-krishi-dark-border dark:bg-krishi-dark-border/20">
                  <TableHead className="w-10">
                    <Checkbox
                      checked={paged.length > 0 && selected.size === paged.length}
                      onCheckedChange={toggleAll}
                    />
                  </TableHead>
                  <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                    {t("admin.colUser")}
                  </TableHead>
                  <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                    {t("admin.colContact")}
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
                  <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                    {t("admin.colJoined")}
                  </TableHead>
                  <TableHead className="w-16" />
                </TableRow>
              </TableHeader>
              <TableBody className="bg-white dark:bg-krishi-dark-surface">
                {paged.map((user, i) => (
                  <TableRow
                    key={user.id}
                    className={cn(
                      "cursor-pointer border-krishi-mist transition-colors hover:bg-krishi-mist/25 dark:border-krishi-dark-border dark:hover:bg-krishi-dark-border/20",
                      i % 2 === 1 && "bg-krishi-mist/15 dark:bg-krishi-dark-border/10",
                      user.status === "suspended" && "opacity-75"
                    )}
                    onClick={() => setDetailUser(user)}
                  >
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <Checkbox
                        checked={selected.has(user.id)}
                        onCheckedChange={() => toggleSelect(user.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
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
                          <p className="font-medium">{user.name}</p>
                          <code className="text-[10px] text-krishi-ink/40 dark:text-krishi-dark-text/40">
                            {user.id}
                          </code>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-0.5 text-sm">
                        <p className="flex items-center gap-1.5 text-krishi-ink/80 dark:text-krishi-dark-text/80">
                          <Mail className="h-3.5 w-3.5 shrink-0 text-krishi-ink/40" />
                          <span className="truncate">{user.email}</span>
                        </p>
                        <p className="flex items-center gap-1.5 font-mono text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                          <Phone className="h-3.5 w-3.5 shrink-0 text-krishi-ink/40" />
                          {user.phone}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {t(ROLE_KEYS[user.role])}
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
                    <TableCell className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                      {formatShortDate(user.joinedAt, lang)}
                    </TableCell>
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => setDetailUser(user)}>
                            {t("admin.viewProfile")}
                          </DropdownMenuItem>
                          {user.status === "active" ? (
                            <DropdownMenuItem onClick={() => suspendUser(user.id)}>
                              {t("admin.suspend")}
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem onClick={() => reactivateUser(user.id)}>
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
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}

          {filtered.length > 0 && (
            <div className="border-t border-krishi-mist px-4 dark:border-krishi-dark-border">
              <AdminPagination
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
                label={`${formatNumber(filtered.length, lang)} ${t("admin.usersCount")}`}
              />
            </div>
          )}
        </CardContent>
      </Card>

      <Sheet open={!!detailUser} onOpenChange={() => setDetailUser(null)}>
        <SheetContent className="w-full sm:max-w-md">
          {detailUser && (
            <>
              <SheetHeader>
                <SheetTitle>{t("admin.userDetailTitle")}</SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-14 w-14">
                    <AvatarFallback className="bg-krishi-leaf/20 text-lg font-semibold text-krishi-canopy dark:text-krishi-sprout">
                      {detailUser.avatarInitials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-lg font-semibold">{detailUser.name}</p>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      <Badge variant="secondary">
                        {t(ROLE_KEYS[detailUser.role])}
                      </Badge>
                      <Badge variant={PLAN_VARIANT[detailUser.plan]}>
                        {t(PLAN_LABEL[detailUser.plan])}
                      </Badge>
                      <Badge
                        variant={
                          detailUser.status === "active" ? "success" : "danger"
                        }
                      >
                        {detailUser.status === "active"
                          ? t("admin.statusActive")
                          : t("admin.statusSuspended")}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 rounded-xl border border-krishi-mist p-4 dark:border-krishi-dark-border">
                  <DetailRow
                    icon={Mail}
                    label={t("auth.email")}
                    value={detailUser.email}
                  />
                  <DetailRow
                    icon={Phone}
                    label={t("auth.phone")}
                    value={detailUser.phone}
                  />
                  <DetailRow
                    label={t("admin.colJoined")}
                    value={formatLogTimestamp(detailUser.joinedAt, lang)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <StatBox
                    icon={Sprout}
                    label={t("admin.userFarms")}
                    value={formatNumber(detailUser.farmCount, lang)}
                  />
                  <StatBox
                    icon={LifeBuoy}
                    label={t("admin.userTickets")}
                    value={formatNumber(detailUser.ticketCount, lang)}
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {detailUser.status === "active" ? (
                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-2 border-krishi-danger/40 text-krishi-danger"
                      onClick={() => suspendUser(detailUser.id)}
                    >
                      <UserX className="h-4 w-4" />
                      {t("admin.suspend")}
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => reactivateUser(detailUser.id)}
                    >
                      {t("admin.reactivateUser")}
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => openPlanDialog(detailUser)}
                  >
                    {t("admin.changePlan")}
                  </Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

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
            <Button onClick={confirmPlanChange}>{t("common.save")}</Button>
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
            <Button className="bg-krishi-danger" onClick={confirmDelete}>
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
    <Card>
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

function DetailRow({
  icon: Icon,
  label,
  value,
}: {
  icon?: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      {Icon && (
        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-krishi-ink/40 dark:text-krishi-dark-text/40" />
      )}
      <div className={cn(!Icon && "pl-7")}>
        <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
          {label}
        </p>
        <p className="text-sm">{value}</p>
      </div>
    </div>
  );
}

function StatBox({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-krishi-mist bg-krishi-mist/20 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-border/20">
      <div className="flex items-center gap-2 text-krishi-ink/50 dark:text-krishi-dark-text/50">
        <Icon className="h-4 w-4" />
        <p className="text-xs">{label}</p>
      </div>
      <p className="mt-2 font-mono text-2xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
        {value}
      </p>
    </div>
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
