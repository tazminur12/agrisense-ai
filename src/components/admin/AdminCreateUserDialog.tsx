"use client";

import { useEffect, useState } from "react";
import { Eye, EyeOff, KeyRound, UserPlus } from "lucide-react";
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
import { fetchAdminRoles, type AdminRoleDto } from "@/lib/admin/roles-api";
import { createAdminUserApi } from "@/lib/admin/users-api";
import { PHONE_REGEX } from "@/lib/auth/identifiers";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import type { SubscriptionPlan, UserStatus } from "@/types/admin";

interface AdminCreateUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: () => void;
}

const INITIAL = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  role: "farmer",
  plan: "free" as SubscriptionPlan,
  location: "",
  status: "active" as UserStatus,
};

function generatePassword(length = 12): string {
  const chars =
    "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%";
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => chars[b % chars.length]).join("");
}

export function AdminCreateUserDialog({
  open,
  onOpenChange,
  onCreated,
}: AdminCreateUserDialogProps) {
  const { lang, t } = useLanguage();
  const [form, setForm] = useState(INITIAL);
  const [roles, setRoles] = useState<AdminRoleDto[]>([]);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [fieldError, setFieldError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setForm(INITIAL);
      setShowPassword(false);
      setFieldError(null);
      setSubmitting(false);
      return;
    }

    void fetchAdminRoles()
      .then((data) => {
        const assignable = data.roles.filter(
          (r) => r.isActive && r.role !== "super_admin"
        );
        setRoles(assignable);
        if (
          assignable.length > 0 &&
          !assignable.some((r) => r.role === form.role)
        ) {
          setForm((prev) => ({ ...prev, role: assignable[0].role }));
        }
      })
      .catch(() => setRoles([]));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- load roles when dialog opens
  }, [open]);

  const set =
    <K extends keyof typeof INITIAL>(key: K, value: (typeof INITIAL)[K]) => {
      setForm((prev) => ({ ...prev, [key]: value }));
      setFieldError(null);
    };

  const validate = (): boolean => {
    if (form.fullName.trim().length < 2) {
      setFieldError(t("admin.createUserErrorName"));
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setFieldError(t("admin.createUserErrorEmail"));
      return false;
    }
    if (!PHONE_REGEX.test(form.phone.trim())) {
      setFieldError(t("admin.createUserErrorPhone"));
      return false;
    }
    if (form.password.length < 6) {
      setFieldError(t("admin.createUserErrorPassword"));
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await createAdminUserApi({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password,
        role: form.role,
        plan: form.plan,
        location: form.location.trim() || undefined,
        status: form.status,
      });
      toast.success(t("admin.createUserSuccess"));
      onOpenChange(false);
      onCreated();
    } catch (err) {
      const code = err instanceof Error ? err.message : "";
      if (code === "email_taken") {
        setFieldError(t("admin.createUserErrorEmailTaken"));
      } else if (code === "phone_taken") {
        setFieldError(t("admin.createUserErrorPhoneTaken"));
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
            <UserPlus className="h-5 w-5" />
          </div>
          <div>
            <DialogTitle className="text-xl text-krishi-ink dark:text-krishi-dark-text">
              {t("admin.createUserTitle")}
            </DialogTitle>
            <DialogDescription className="mt-1.5 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {t("admin.createUserDesc")}
            </DialogDescription>
          </div>
        </DialogHeader>

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-5 pt-1">
          <section className="space-y-3.5 rounded-xl border border-krishi-mist/80 bg-krishi-rice/40 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
            <p className="text-xs font-semibold uppercase tracking-wider text-krishi-canopy dark:text-krishi-sprout">
              {t("admin.createUserSectionAccount")}
            </p>

            <Field label={t("auth.fullName")} htmlFor="create-user-name">
              <Input
                id="create-user-name"
                value={form.fullName}
                onChange={(e) => set("fullName", e.target.value)}
                placeholder={t("admin.createUserNamePlaceholder")}
                className="rounded-xl bg-white dark:bg-krishi-dark-surface"
                autoComplete="off"
              />
            </Field>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <Field label={t("auth.email")} htmlFor="create-user-email">
                <Input
                  id="create-user-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder="user@example.com"
                  className="rounded-xl bg-white dark:bg-krishi-dark-surface"
                  autoComplete="off"
                />
              </Field>
              <Field label={t("auth.phone")} htmlFor="create-user-phone">
                <Input
                  id="create-user-phone"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="rounded-xl bg-white font-mono dark:bg-krishi-dark-surface"
                  autoComplete="off"
                  inputMode="numeric"
                />
              </Field>
            </div>

            <Field label={t("auth.password")} htmlFor="create-user-password">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Input
                    id="create-user-password"
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={(e) => set("password", e.target.value)}
                    placeholder={t("admin.createUserPasswordPlaceholder")}
                    className="rounded-xl bg-white pr-10 font-mono dark:bg-krishi-dark-surface"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-krishi-ink/45 hover:text-krishi-canopy dark:text-krishi-dark-text/45 dark:hover:text-krishi-sprout"
                    aria-label={
                      showPassword
                        ? t("admin.createUserHidePassword")
                        : t("admin.createUserShowPassword")
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  className="shrink-0 gap-1.5 rounded-xl"
                  onClick={() => {
                    set("password", generatePassword());
                    setShowPassword(true);
                  }}
                >
                  <KeyRound className="h-4 w-4" />
                  <span className="hidden sm:inline">
                    {t("admin.createUserGenerate")}
                  </span>
                </Button>
              </div>
            </Field>
          </section>

          <section className="space-y-3.5 rounded-xl border border-krishi-mist/80 bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
            <p className="text-xs font-semibold uppercase tracking-wider text-krishi-canopy dark:text-krishi-sprout">
              {t("admin.createUserSectionAccess")}
            </p>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <Field label={t("admin.colRole")} htmlFor="create-user-role">
                <Select
                  value={form.role}
                  onValueChange={(v) => set("role", v)}
                >
                  <SelectTrigger
                    id="create-user-role"
                    className="rounded-xl bg-white dark:bg-krishi-dark-surface"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((role) => (
                      <SelectItem key={role.role} value={role.role}>
                        {lang === "bn" ? role.labelBn : role.labelEn}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <Field label={t("admin.colPlan")} htmlFor="create-user-plan">
                <Select
                  value={form.plan}
                  onValueChange={(v) => set("plan", v as SubscriptionPlan)}
                >
                  <SelectTrigger
                    id="create-user-plan"
                    className="rounded-xl bg-white dark:bg-krishi-dark-surface"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="free">{t("admin.planFree")}</SelectItem>
                    <SelectItem value="pro">{t("admin.planPro")}</SelectItem>
                    <SelectItem value="enterprise">
                      {t("admin.planEnterprise")}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              <Field
                label={t("admin.colDistrict")}
                htmlFor="create-user-location"
              >
                <Input
                  id="create-user-location"
                  value={form.location}
                  onChange={(e) => set("location", e.target.value)}
                  placeholder={t("admin.createUserLocationPlaceholder")}
                  className="rounded-xl bg-white dark:bg-krishi-dark-surface"
                />
              </Field>

              <Field label={t("admin.colStatus")} htmlFor="create-user-status">
                <Select
                  value={form.status}
                  onValueChange={(v) => set("status", v as UserStatus)}
                >
                  <SelectTrigger
                    id="create-user-status"
                    className="rounded-xl bg-white dark:bg-krishi-dark-surface"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">
                      {t("admin.statusActive")}
                    </SelectItem>
                    <SelectItem value="suspended">
                      {t("admin.statusSuspended")}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>
          </section>

          {fieldError && (
            <p
              className={cn(
                "rounded-xl border border-krishi-danger/30 bg-krishi-danger/5 px-3 py-2 text-sm text-krishi-danger"
              )}
              role="alert"
            >
              {fieldError}
            </p>
          )}

          <DialogFooter className="gap-2 sm:gap-2">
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
              <UserPlus className="h-4 w-4" />
              {submitting
                ? t("admin.createUserSubmitting")
                : t("admin.createUserSubmit")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label
        htmlFor={htmlFor}
        className="text-sm font-medium text-krishi-ink dark:text-krishi-dark-text"
      >
        {label}
      </Label>
      {children}
    </div>
  );
}
