"use client";

import {
  GraduationCap,
  ShoppingBag,
  Sprout,
  Tractor,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { roleTranslationKeys, userRoles } from "@/lib/auth-schemas";
import type { TranslationKey } from "@/lib/translations";
import { useLanguage } from "@/hooks/useLanguage";
import type { UserRole } from "@/types";

const roleIcons: Record<UserRole, typeof Sprout> = {
  farmer: Sprout,
  farm_owner: Tractor,
  buyer: ShoppingBag,
  expert: GraduationCap,
};

const roleDescKeys: Record<UserRole, TranslationKey> = {
  farmer: "onboarding.roleFarmerDesc",
  farm_owner: "onboarding.roleFarmOwnerDesc",
  buyer: "onboarding.roleBuyerDesc",
  expert: "onboarding.roleExpertDesc",
};

interface RoleSelectorProps {
  value: UserRole | undefined;
  onChange: (role: UserRole) => void;
  error?: boolean;
}

export function RoleSelector({ value, onChange, error }: RoleSelectorProps) {
  const { t } = useLanguage();

  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {userRoles.map((role) => {
        const Icon = roleIcons[role];
        const selected = value === role;

        return (
          <button
            key={role}
            type="button"
            onClick={() => onChange(role)}
            className={cn(
              "flex min-h-[52px] items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-all",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:focus-visible:ring-offset-krishi-dark-bg",
              selected
                ? "border-krishi-canopy bg-krishi-canopy/8 shadow-sm dark:border-krishi-leaf dark:bg-krishi-leaf/12"
                : "border-krishi-mist hover:border-krishi-leaf/40 hover:bg-krishi-mist/30 dark:border-krishi-dark-border dark:hover:border-krishi-leaf/30",
              error && !selected && "border-krishi-danger/40"
            )}
          >
            <span
              className={cn(
                "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors",
                selected
                  ? "bg-krishi-canopy text-white dark:bg-krishi-leaf"
                  : "bg-krishi-mist/60 text-krishi-ink/50 dark:bg-krishi-dark-border dark:text-krishi-dark-text/50"
              )}
            >
              <Icon className="h-4 w-4" />
            </span>
            <span className="min-w-0">
              <span
                className={cn(
                  "block text-sm font-semibold leading-tight",
                  selected
                    ? "text-krishi-canopy dark:text-krishi-sprout"
                    : "text-krishi-ink dark:text-krishi-dark-text"
                )}
              >
                {t(roleTranslationKeys[role])}
              </span>
              <span className="mt-0.5 block text-xs leading-snug text-krishi-ink/55 dark:text-krishi-dark-text/55">
                {t(roleDescKeys[role])}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
