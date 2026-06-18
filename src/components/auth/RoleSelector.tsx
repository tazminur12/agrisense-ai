"use client";

import { cn } from "@/lib/utils";
import { roleTranslationKeys, userRoles } from "@/lib/auth-schemas";
import { useLanguage } from "@/hooks/useLanguage";
import type { UserRole } from "@/types";

interface RoleSelectorProps {
  value: UserRole | undefined;
  onChange: (role: UserRole) => void;
  error?: boolean;
}

export function RoleSelector({ value, onChange, error }: RoleSelectorProps) {
  const { t } = useLanguage();

  return (
    <div className="grid grid-cols-2 gap-2">
      {userRoles.map((role) => (
        <button
          key={role}
          type="button"
          onClick={() => onChange(role)}
          className={cn(
            "min-h-[44px] rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:focus-visible:ring-offset-krishi-dark-bg",
            value === role
              ? "border-krishi-canopy bg-krishi-canopy/10 text-krishi-canopy dark:border-krishi-leaf dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
              : "border-krishi-mist text-krishi-ink/70 hover:border-krishi-leaf/40 dark:border-krishi-dark-border dark:text-krishi-dark-text/70",
            error && value !== role && "border-krishi-danger/50"
          )}
        >
          {t(roleTranslationKeys[role])}
        </button>
      ))}
    </div>
  );
}
