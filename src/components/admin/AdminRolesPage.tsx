"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  KeyRound,
  RotateCcw,
  Save,
  Shield,
  ShieldCheck,
  ShieldPlus,
  Trash2,
  Users,
  Lock,
} from "lucide-react";
import { toast } from "sonner";
import { AdminCreateRoleDialog } from "@/components/admin/AdminCreateRoleDialog";
import { AdminPageHeader } from "@/components/admin/AdminShared";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  deleteAdminRoleApi,
  fetchAdminRoles,
  patchAdminRoleApi,
  type AdminRoleDto,
  type PermissionMap,
} from "@/lib/admin/roles-api";
import type {
  PermissionGroupId,
  PermissionMeta,
} from "@/lib/admin/role-permissions";
import { formatNumber } from "@/lib/format-date";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";
import { cn } from "@/lib/utils";

export function AdminRolesPage() {
  const { lang, t } = useLanguage();
  const [roles, setRoles] = useState<AdminRoleDto[]>([]);
  const [catalog, setCatalog] = useState<{
    permissions: PermissionMeta[];
    groups: { id: PermissionGroupId; labelKey: string }[];
  } | null>(null);
  const [stats, setStats] = useState({
    totalRoles: 0,
    activeRoles: 0,
    totalUsers: 0,
    assignedUsers: 0,
  });
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [draft, setDraft] = useState<AdminRoleDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchAdminRoles();
      setRoles(data.roles);
      setStats(data.stats);
      setCatalog(data.catalog);
      setSelectedRole((prev) => {
        const stillExists = prev
          ? data.roles.some((r) => r.role === prev)
          : false;
        return stillExists ? prev : (data.roles[0]?.role ?? null);
      });
    } catch {
      toast.error(t("auth.toastError"));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (!selectedRole) {
      setDraft(null);
      return;
    }
    const current = roles.find((r) => r.role === selectedRole);
    if (current) {
      setDraft({ ...current, permissions: { ...current.permissions } });
    }
  }, [roles, selectedRole]);

  const selected = useMemo(
    () => roles.find((r) => r.role === selectedRole) ?? null,
    [roles, selectedRole]
  );

  const dirty = useMemo(() => {
    if (!selected || !draft || draft.role !== selected.role) return false;
    return (
      draft.isActive !== selected.isActive ||
      draft.descriptionBn !== selected.descriptionBn ||
      draft.descriptionEn !== selected.descriptionEn ||
      JSON.stringify(draft.permissions) !== JSON.stringify(selected.permissions)
    );
  }, [draft, selected]);

  const selectRole = (role: AdminRoleDto) => {
    setSelectedRole(role.role);
    setDraft({ ...role, permissions: { ...role.permissions } });
  };

  const togglePermission = (key: keyof PermissionMap, value: boolean) => {
    if (!draft || draft.role === "super_admin") return;
    setDraft((prev) =>
      prev
        ? {
            ...prev,
            permissions: { ...prev.permissions, [key]: value },
          }
        : prev
    );
  };

  const handleSave = async () => {
    if (!draft) return;
    setSaving(true);
    try {
      const updated = await patchAdminRoleApi(draft.role, {
        isActive: draft.isActive,
        descriptionBn: draft.descriptionBn,
        descriptionEn: draft.descriptionEn,
        permissions: draft.permissions,
      });
      setRoles((prev) =>
        prev.map((r) => (r.role === updated.role ? updated : r))
      );
      setDraft({ ...updated, permissions: { ...updated.permissions } });
      toast.success(t("admin.rolesSaved"));
      const refreshed = await fetchAdminRoles();
      setStats(refreshed.stats);
    } catch (err) {
      const code = err instanceof Error ? err.message : "";
      if (code === "cannot_deactivate_super_admin") {
        toast.error(t("admin.rolesCannotDeactivateAdmin"));
      } else {
        toast.error(t("auth.toastError"));
      }
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!draft) return;
    setSaving(true);
    try {
      const updated = await patchAdminRoleApi(draft.role, { reset: true });
      setRoles((prev) =>
        prev.map((r) => (r.role === updated.role ? updated : r))
      );
      setDraft({ ...updated, permissions: { ...updated.permissions } });
      toast.success(t("admin.rolesReset"));
    } catch {
      toast.error(t("auth.toastError"));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!draft || draft.isSystem) return;
    if (!window.confirm(t("admin.createRoleConfirmDelete"))) return;
    setSaving(true);
    try {
      await deleteAdminRoleApi(draft.role);
      toast.success(t("admin.createRoleDeleted"));
      setSelectedRole(null);
      await load();
    } catch (err) {
      const code = err instanceof Error ? err.message : "";
      if (code === "role_in_use") {
        toast.error(t("admin.createRoleErrorInUse"));
      } else if (code === "cannot_delete_system_role") {
        toast.error(t("admin.createRoleErrorSystemDelete"));
      } else {
        toast.error(t("auth.toastError"));
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.navRoles")}
        description={t("admin.rolesDesc")}
        action={
          <Button
            size="sm"
            className="gap-2 bg-krishi-canopy hover:bg-krishi-leaf"
            onClick={() => setCreateOpen(true)}
          >
            <ShieldPlus className="h-4 w-4" />
            {t("admin.createRole")}
          </Button>
        }
      />

      <AdminCreateRoleDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        existingRoles={roles}
        onCreated={(created) => {
          setSelectedRole(created.role);
          void load();
        }}
      />

      <section className="relative overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-krishi-sprout/15 blur-3xl"
          aria-hidden
        />
        <div className="relative grid gap-3 p-5 sm:grid-cols-2 xl:grid-cols-4 sm:p-6">
          <StatChip
            icon={Shield}
            label={t("admin.rolesTotal")}
            value={formatNumber(stats.totalRoles, lang)}
          />
          <StatChip
            icon={ShieldCheck}
            label={t("admin.rolesActive")}
            value={formatNumber(stats.activeRoles, lang)}
          />
          <StatChip
            icon={Users}
            label={t("admin.rolesAssignedUsers")}
            value={formatNumber(stats.assignedUsers, lang)}
          />
          <StatChip
            icon={KeyRound}
            label={t("admin.rolesPermissions")}
            value={formatNumber(catalog?.permissions.length ?? 0, lang)}
          />
        </div>
      </section>

      {loading ? (
        <div className="grid gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
          <div className="h-96 animate-pulse rounded-2xl bg-krishi-mist/60 dark:bg-krishi-dark-border/40" />
          <div className="h-96 animate-pulse rounded-2xl bg-krishi-mist/60 dark:bg-krishi-dark-border/40" />
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[360px_minmax(0,1fr)]">
          <Card className="overflow-hidden rounded-2xl border-krishi-mist shadow-sm">
            <CardHeader className="border-b border-krishi-mist bg-krishi-rice/50 py-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
              <p className="text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                {t("admin.rolesCatalog")}
              </p>
              <p className="text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
                {t("admin.rolesCatalogHint")}
              </p>
            </CardHeader>
            <CardContent className="space-y-2 p-3">
              {roles.map((role) => {
                const active = role.role === selectedRole;
                const label = lang === "bn" ? role.labelBn : role.labelEn;
                return (
                  <button
                    key={role.role}
                    type="button"
                    onClick={() => selectRole(role)}
                    className={cn(
                      "w-full rounded-xl border px-3.5 py-3 text-left transition-colors",
                      active
                        ? "border-krishi-canopy/40 bg-krishi-canopy/8 dark:border-krishi-leaf/40 dark:bg-krishi-leaf/10"
                        : "border-transparent bg-transparent hover:bg-krishi-mist/50 dark:hover:bg-krishi-dark-border/40"
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate font-medium text-krishi-ink dark:text-krishi-dark-text">
                          {label}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] text-krishi-ink/40 dark:text-krishi-dark-text/40">
                          {role.role}
                        </p>
                      </div>
                      <Badge variant={role.isActive ? "success" : "secondary"}>
                        {role.isActive
                          ? t("admin.statusActive")
                          : t("admin.rolesInactive")}
                      </Badge>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" />
                        {formatNumber(role.userCount, lang)}
                      </span>
                      <span className="text-krishi-ink/25">·</span>
                      <span>
                        {formatNumber(role.enabledPermissionCount, lang)}/
                        {formatNumber(role.totalPermissionCount, lang)}{" "}
                        {t("admin.rolesPermsShort")}
                      </span>
                    </div>
                  </button>
                );
              })}
            </CardContent>
          </Card>

          {draft ? (
            <Card className="overflow-hidden rounded-2xl border-krishi-mist shadow-sm">
              <CardHeader className="space-y-4 border-b border-krishi-mist bg-krishi-rice/40 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-xl font-semibold text-krishi-ink dark:text-krishi-dark-text">
                        {lang === "bn" ? draft.labelBn : draft.labelEn}
                      </h2>
                      {draft.isSystem && (
                        <Badge variant="secondary" className="gap-1">
                          <Lock className="h-3 w-3" />
                          {t("admin.rolesSystem")}
                        </Badge>
                      )}
                    </div>
                    <p className="mt-1 font-mono text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45">
                      {draft.role}
                    </p>
                    <p className="mt-2 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                      {t("admin.rolesUpdated")}:{" "}
                      {formatRelativeTime(draft.updatedAt, lang)}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="rounded-xl"
                    >
                      <Link href={`/admin/users?role=${draft.role}`}>
                        <Users className="mr-1.5 h-4 w-4" />
                        {t("admin.rolesViewUsers")}
                      </Link>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-xl"
                      disabled={saving}
                      onClick={() => void handleReset()}
                    >
                      <RotateCcw className="mr-1.5 h-4 w-4" />
                      {t("admin.rolesResetDefaults")}
                    </Button>
                    {!draft.isSystem && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="rounded-xl border-krishi-danger/40 text-krishi-danger"
                        disabled={saving}
                        onClick={() => void handleDelete()}
                      >
                        <Trash2 className="mr-1.5 h-4 w-4" />
                        {t("admin.delete")}
                      </Button>
                    )}
                    <Button
                      size="sm"
                      className="rounded-xl bg-krishi-canopy hover:bg-krishi-leaf"
                      disabled={!dirty || saving}
                      onClick={() => void handleSave()}
                    >
                      <Save className="mr-1.5 h-4 w-4" />
                      {saving ? t("admin.rolesSaving") : t("admin.rolesSave")}
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-krishi-mist bg-white px-4 py-3 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
                  <div>
                    <p className="text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
                      {t("admin.rolesRoleActive")}
                    </p>
                    <p className="text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
                      {draft.role === "super_admin"
                        ? t("admin.rolesAdminLockedHint")
                        : t("admin.rolesRoleActiveHint")}
                    </p>
                  </div>
                  <Switch
                    checked={draft.isActive}
                    disabled={draft.role === "super_admin" || saving}
                    onCheckedChange={(checked) =>
                      setDraft((prev) =>
                        prev ? { ...prev, isActive: checked } : prev
                      )
                    }
                  />
                </div>
              </CardHeader>

              <CardContent className="space-y-6 p-5 sm:p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="role-desc-bn">
                      {t("admin.rolesDescBn")}
                    </Label>
                    <Textarea
                      id="role-desc-bn"
                      value={draft.descriptionBn}
                      onChange={(e) =>
                        setDraft((prev) =>
                          prev
                            ? { ...prev, descriptionBn: e.target.value }
                            : prev
                        )
                      }
                      rows={3}
                      className="rounded-xl bg-white dark:bg-krishi-dark-surface"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="role-desc-en">
                      {t("admin.rolesDescEn")}
                    </Label>
                    <Textarea
                      id="role-desc-en"
                      value={draft.descriptionEn}
                      onChange={(e) =>
                        setDraft((prev) =>
                          prev
                            ? { ...prev, descriptionEn: e.target.value }
                            : prev
                        )
                      }
                      rows={3}
                      className="rounded-xl bg-white dark:bg-krishi-dark-surface"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                      {t("admin.rolesPermissionMatrix")}
                    </h3>
                    <p className="mt-1 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
                      {draft.role === "super_admin"
                        ? t("admin.rolesAdminPermsLocked")
                        : t("admin.rolesPermissionHint")}
                    </p>
                  </div>

                  {catalog?.groups.map((group) => {
                    const items = catalog.permissions.filter(
                      (p) => p.group === group.id
                    );
                    if (items.length === 0) return null;
                    return (
                      <section
                        key={group.id}
                        className="rounded-2xl border border-krishi-mist/80 dark:border-krishi-dark-border"
                      >
                        <div className="border-b border-krishi-mist/80 bg-krishi-rice/40 px-4 py-2.5 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
                          <p className="text-xs font-semibold uppercase tracking-wider text-krishi-canopy dark:text-krishi-sprout">
                            {t(group.labelKey as TranslationKey)}
                          </p>
                        </div>
                        <ul className="divide-y divide-krishi-mist/80 dark:divide-krishi-dark-border">
                          {items.map((perm) => (
                            <li
                              key={perm.key}
                              className="flex items-start justify-between gap-4 px-4 py-3.5"
                            >
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
                                  {t(perm.labelKey as TranslationKey)}
                                </p>
                                <p className="mt-0.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
                                  {t(perm.descriptionKey as TranslationKey)}
                                </p>
                                <p className="mt-1 font-mono text-[10px] text-krishi-ink/35 dark:text-krishi-dark-text/35">
                                  {perm.key}
                                </p>
                              </div>
                              <Switch
                                checked={draft.permissions[perm.key]}
                                disabled={
                                  draft.role === "super_admin" || saving
                                }
                                onCheckedChange={(checked) =>
                                  togglePermission(perm.key, checked)
                                }
                              />
                            </li>
                          ))}
                        </ul>
                      </section>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="flex min-h-[320px] items-center justify-center rounded-2xl border border-dashed border-krishi-mist bg-white dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
              <p className="text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
                {t("admin.rolesEmptySelect")}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function StatChip({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-krishi-mist/70 bg-krishi-rice/40 px-4 py-3 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
          <Icon className="h-4 w-4" />
        </div>
        <div>
          <p className="text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
            {label}
          </p>
          <p className="font-mono text-lg font-semibold text-krishi-canopy dark:text-krishi-sprout">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}
