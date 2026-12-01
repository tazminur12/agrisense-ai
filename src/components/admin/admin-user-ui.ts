import type { TranslationKey } from "@/lib/translations";
import type { PlatformRole, SubscriptionPlan } from "@/types/admin";

export const PLAN_LABEL: Record<
  SubscriptionPlan,
  "admin.planFree" | "admin.planPro" | "admin.planEnterprise"
> = {
  free: "admin.planFree",
  pro: "admin.planPro",
  enterprise: "admin.planEnterprise",
};

export const ROLE_KEYS: Record<PlatformRole, TranslationKey> = {
  farmer: "admin.roleFarmer",
  farm_owner: "admin.roleFarmOwner",
  buyer: "admin.roleBuyer",
  expert: "admin.roleExpert",
  company: "admin.roleCompany",
  ngo: "admin.roleNgo",
  cooperative: "admin.roleCooperative",
  super_admin: "admin.roleSuperAdmin",
  agriculture_officer: "admin.roleAgricultureOfficer",
};

export function resolveRoleLabelKey(
  role: string
): TranslationKey | null {
  if (Object.prototype.hasOwnProperty.call(ROLE_KEYS, role)) {
    return ROLE_KEYS[role as PlatformRole];
  }
  return null;
}

export const PLAN_VARIANT: Record<
  SubscriptionPlan,
  "secondary" | "default" | "warning"
> = {
  free: "secondary",
  pro: "default",
  enterprise: "warning",
};
