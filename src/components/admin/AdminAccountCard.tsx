"use client";

import { Mail, Shield } from "lucide-react";
import type { adminAccounts } from "@/components/admin/admin-data";
import {
  ADMIN_ROLE_LABEL,
  ADMIN_ROLE_VARIANT,
  getAdminInitial,
  isSuperAdmin,
} from "@/components/admin/admin-settings-ui";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

type AdminAccount = (typeof adminAccounts)[number];

interface AdminAccountCardProps {
  account: AdminAccount;
}

export function AdminAccountCard({ account }: AdminAccountCardProps) {
  const { t } = useLanguage();
  const role = account.role as keyof typeof ADMIN_ROLE_LABEL;
  const superAdmin = isSuperAdmin(account.role);

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-krishi-mist bg-white shadow-sm transition-all hover:border-krishi-leaf/40 hover:shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-krishi-leaf/8 blur-2xl"
        aria-hidden
      />

      <div className="relative flex items-start gap-4 p-4">
        <div
          className={cn(
            "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-base font-semibold",
            superAdmin
              ? "bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
              : "bg-krishi-mist text-krishi-ink/70 dark:bg-krishi-dark-border dark:text-krishi-dark-text/70"
          )}
        >
          {getAdminInitial(account.name)}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                  {account.name}
                </h3>
                {superAdmin && (
                  <Shield className="h-4 w-4 text-krishi-sun" aria-hidden />
                )}
              </div>
              <p className="mt-1 flex items-center gap-1.5 truncate text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                <Mail className="h-3.5 w-3.5 shrink-0" />
                {account.email}
              </p>
            </div>
            <Badge
              variant={account.active ? "success" : "secondary"}
              className="shrink-0 gap-1.5"
            >
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  account.active ? "bg-krishi-sprout" : "bg-krishi-ink/30"
                )}
              />
              {account.active ? t("admin.active") : t("admin.inactive")}
            </Badge>
          </div>

          <div className="mt-3">
            <Badge variant={ADMIN_ROLE_VARIANT[role] ?? "outline"}>
              {t(ADMIN_ROLE_LABEL[role] ?? "admin.roleSubAdmin")}
            </Badge>
          </div>
        </div>
      </div>
    </article>
  );
}
