"use client";

import { useEffect, useMemo, useState } from "react";
import { ShieldPlus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { ROLE_SLUG_REGEX } from "@/lib/admin/role-permissions";
import {
  createAdminRoleApi,
  type AdminRoleDto,
} from "@/lib/admin/roles-api";
import { useLanguage } from "@/hooks/useLanguage";

interface AdminCreateRoleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  existingRoles: AdminRoleDto[];
  onCreated: (role: AdminRoleDto) => void;
}

const INITIAL = {
  role: "",
  labelBn: "",
  labelEn: "",
  descriptionBn: "",
  descriptionEn: "",
  copyFrom: "farmer",
  isActive: true,
};

export function AdminCreateRoleDialog({
  open,
  onOpenChange,
  existingRoles,
  onCreated,
}: AdminCreateRoleDialogProps) {
  const { lang, t } = useLanguage();
  const [form, setForm] = useState(INITIAL);
  const [submitting, setSubmitting] = useState(false);
  const [fieldError, setFieldError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setForm({
        ...INITIAL,
        copyFrom: existingRoles.find((r) => r.role === "farmer")?.role ?? "farmer",
      });
      setFieldError(null);
      setSubmitting(false);
    }
  }, [open, existingRoles]);

  const copyOptions = useMemo(() => existingRoles, [existingRoles]);

  const set = <K extends keyof typeof INITIAL>(
    key: K,
    value: (typeof INITIAL)[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setFieldError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = form.role.trim().toLowerCase();

    if (!ROLE_SLUG_REGEX.test(slug)) {
      setFieldError(t("admin.createRoleErrorSlug"));
      return;
    }
    if (form.labelBn.trim().length < 2 || form.labelEn.trim().length < 2) {
      setFieldError(t("admin.createRoleErrorLabel"));
      return;
    }
    if (
      form.descriptionBn.trim().length < 4 ||
      form.descriptionEn.trim().length < 4
    ) {
      setFieldError(t("admin.createRoleErrorDesc"));
      return;
    }

    setSubmitting(true);
    try {
      const created = await createAdminRoleApi({
        role: slug,
        labelBn: form.labelBn.trim(),
        labelEn: form.labelEn.trim(),
        descriptionBn: form.descriptionBn.trim(),
        descriptionEn: form.descriptionEn.trim(),
        isActive: form.isActive,
        copyFrom: form.copyFrom || undefined,
      });
      toast.success(t("admin.createRoleSuccess"));
      onOpenChange(false);
      onCreated(created);
    } catch (err) {
      const code = err instanceof Error ? err.message : "";
      if (code === "role_taken") {
        setFieldError(t("admin.createRoleErrorTaken"));
      } else if (code === "role_reserved") {
        setFieldError(t("admin.createRoleErrorReserved"));
      } else if (code === "invalid_role_slug") {
        setFieldError(t("admin.createRoleErrorSlug"));
      } else {
        toast.error(t("auth.toastError"));
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto border-krishi-mist sm:max-w-lg dark:border-krishi-dark-border">
        <DialogHeader className="space-y-3 text-left">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
            <ShieldPlus className="h-5 w-5" />
          </div>
          <div>
            <DialogTitle className="text-xl text-krishi-ink dark:text-krishi-dark-text">
              {t("admin.createRoleTitle")}
            </DialogTitle>
            <DialogDescription className="mt-1.5 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {t("admin.createRoleDesc")}
            </DialogDescription>
          </div>
        </DialogHeader>

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-5 pt-1">
          <section className="space-y-3.5 rounded-xl border border-krishi-mist/80 bg-krishi-rice/40 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
            <p className="text-xs font-semibold uppercase tracking-wider text-krishi-canopy dark:text-krishi-sprout">
              {t("admin.createRoleSectionIdentity")}
            </p>

            <div className="space-y-1.5">
              <Label htmlFor="create-role-slug">{t("admin.createRoleSlug")}</Label>
              <Input
                id="create-role-slug"
                value={form.role}
                onChange={(e) =>
                  set(
                    "role",
                    e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, "")
                  )
                }
                placeholder="field_agent"
                className="rounded-xl bg-white font-mono dark:bg-krishi-dark-surface"
                autoComplete="off"
              />
              <p className="text-[11px] text-krishi-ink/45 dark:text-krishi-dark-text/45">
                {t("admin.createRoleSlugHint")}
              </p>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="create-role-label-bn">
                  {t("admin.createRoleLabelBn")}
                </Label>
                <Input
                  id="create-role-label-bn"
                  value={form.labelBn}
                  onChange={(e) => set("labelBn", e.target.value)}
                  className="rounded-xl bg-white dark:bg-krishi-dark-surface"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="create-role-label-en">
                  {t("admin.createRoleLabelEn")}
                </Label>
                <Input
                  id="create-role-label-en"
                  value={form.labelEn}
                  onChange={(e) => set("labelEn", e.target.value)}
                  className="rounded-xl bg-white dark:bg-krishi-dark-surface"
                />
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="create-role-desc-bn">
                  {t("admin.rolesDescBn")}
                </Label>
                <Textarea
                  id="create-role-desc-bn"
                  value={form.descriptionBn}
                  onChange={(e) => set("descriptionBn", e.target.value)}
                  rows={3}
                  className="rounded-xl bg-white dark:bg-krishi-dark-surface"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="create-role-desc-en">
                  {t("admin.rolesDescEn")}
                </Label>
                <Textarea
                  id="create-role-desc-en"
                  value={form.descriptionEn}
                  onChange={(e) => set("descriptionEn", e.target.value)}
                  rows={3}
                  className="rounded-xl bg-white dark:bg-krishi-dark-surface"
                />
              </div>
            </div>
          </section>

          <section className="space-y-3.5 rounded-xl border border-krishi-mist/80 bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
            <p className="text-xs font-semibold uppercase tracking-wider text-krishi-canopy dark:text-krishi-sprout">
              {t("admin.createRoleSectionAccess")}
            </p>

            <div className="space-y-1.5">
              <Label htmlFor="create-role-copy">
                {t("admin.createRoleCopyFrom")}
              </Label>
              <Select
                value={form.copyFrom}
                onValueChange={(v) => set("copyFrom", v)}
              >
                <SelectTrigger
                  id="create-role-copy"
                  className="rounded-xl bg-white dark:bg-krishi-dark-surface"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {copyOptions.map((role) => (
                    <SelectItem key={role.role} value={role.role}>
                      {lang === "bn" ? role.labelBn : role.labelEn}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-[11px] text-krishi-ink/45 dark:text-krishi-dark-text/45">
                {t("admin.createRoleCopyHint")}
              </p>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-krishi-mist px-3 py-2.5 dark:border-krishi-dark-border">
              <div>
                <p className="text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
                  {t("admin.rolesRoleActive")}
                </p>
                <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                  {t("admin.rolesRoleActiveHint")}
                </p>
              </div>
              <Switch
                checked={form.isActive}
                onCheckedChange={(checked) => set("isActive", checked)}
              />
            </div>
          </section>

          {fieldError && (
            <p
              className="rounded-xl border border-krishi-danger/30 bg-krishi-danger/5 px-3 py-2 text-sm text-krishi-danger"
              role="alert"
            >
              {fieldError}
            </p>
          )}

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              className="rounded-xl"
              disabled={submitting}
              onClick={() => onOpenChange(false)}
            >
              {t("common.cancel")}
            </Button>
            <Button
              type="submit"
              disabled={submitting}
              className="gap-2 rounded-xl bg-krishi-canopy hover:bg-krishi-leaf"
            >
              <ShieldPlus className="h-4 w-4" />
              {submitting
                ? t("admin.createRoleSubmitting")
                : t("admin.createRoleSubmit")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
