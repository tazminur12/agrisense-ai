import type { TranslationKey } from "@/lib/translations";
import {
  Bot,
  Leaf,
  Megaphone,
  Shield,
  ShieldCheck,
  Store,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type AdminRole = "super_admin" | "sub_admin";

export const ADMIN_ROLE_LABEL: Record<AdminRole, TranslationKey> = {
  super_admin: "admin.roleSuperAdmin",
  sub_admin: "admin.roleSubAdmin",
};

export const ADMIN_ROLE_VARIANT: Record<AdminRole, "default" | "secondary"> = {
  super_admin: "default",
  sub_admin: "secondary",
};

export const FLAG_META: Record<
  string,
  { icon: LucideIcon; descKey: TranslationKey; caution?: boolean }
> = {
  marketplace: {
    icon: Store,
    descKey: "admin.flagMarketplaceDesc",
  },
  ai_chat: {
    icon: Bot,
    descKey: "admin.flagAiChatDesc",
  },
  disease_detection: {
    icon: Leaf,
    descKey: "admin.flagDiseaseDesc",
  },
  maintenance_mode: {
    icon: Wrench,
    descKey: "admin.flagMaintenanceDesc",
    caution: true,
  },
};

export function getAdminInitial(name: string): string {
  return name.charAt(0).toUpperCase();
}

export function isSuperAdmin(role: string): boolean {
  return role === "super_admin";
}

export const SETTINGS_SECTION_ICON = {
  team: ShieldCheck,
  flags: Shield,
  broadcast: Megaphone,
} as const;
