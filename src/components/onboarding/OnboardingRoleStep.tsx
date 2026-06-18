"use client";

import {
  GraduationCap,
  ShoppingBag,
  Sprout,
  Warehouse,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { roleTranslationKeys, userRoles } from "@/lib/auth-schemas";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types";

const roleIcons: Record<UserRole, React.ComponentType<{ className?: string }>> = {
  farmer: Sprout,
  farm_owner: Warehouse,
  buyer: ShoppingBag,
  expert: GraduationCap,
};

const roleDescriptions: Record<UserRole, "onboarding.roleFarmerDesc" | "onboarding.roleFarmOwnerDesc" | "onboarding.roleBuyerDesc" | "onboarding.roleExpertDesc"> = {
  farmer: "onboarding.roleFarmerDesc",
  farm_owner: "onboarding.roleFarmOwnerDesc",
  buyer: "onboarding.roleBuyerDesc",
  expert: "onboarding.roleExpertDesc",
};

interface OnboardingRoleStepProps {
  value?: UserRole;
  onChange: (role: UserRole) => void;
  onNext: () => void;
}

export function OnboardingRoleStep({ value, onChange, onNext }: OnboardingRoleStepProps) {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <div className="text-center sm:text-left">
        <h2 className="text-xl font-semibold text-krishi-ink dark:text-krishi-dark-text">
          {t("onboarding.roleTitle")}
        </h2>
        <p className="mt-2 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
          {t("onboarding.roleSubtitle")}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {userRoles.map((role) => {
          const Icon = roleIcons[role];
          const selected = value === role;

          return (
            <button
              key={role}
              type="button"
              onClick={() => onChange(role)}
              className={cn(
                "flex min-h-[88px] flex-col items-start gap-2 rounded-xl border-2 p-4 text-left transition-all",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
                selected
                  ? "border-krishi-leaf bg-krishi-canopy/5 shadow-sm dark:bg-krishi-leaf/10"
                  : "border-krishi-mist bg-white hover:border-krishi-leaf/40 dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
              )}
            >
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-xl",
                  selected
                    ? "bg-krishi-canopy text-white dark:bg-krishi-leaf dark:text-krishi-dark-bg"
                    : "bg-krishi-mist/60 text-krishi-canopy dark:bg-krishi-dark-border dark:text-krishi-sprout"
                )}
              >
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <p className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                  {t(roleTranslationKeys[role])}
                </p>
                <p className="mt-0.5 text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                  {t(roleDescriptions[role])}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <Button
        type="button"
        size="lg"
        className="min-h-[44px] w-full sm:w-auto sm:min-w-[200px]"
        disabled={!value}
        onClick={onNext}
      >
        {t("onboarding.next")}
      </Button>
    </div>
  );
}
