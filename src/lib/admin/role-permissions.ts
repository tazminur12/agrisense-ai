import type { PlatformRole } from "@/types/admin";

/** Stable permission keys used across Role Management. */
export const PERMISSION_KEYS = [
  "dashboard.access",
  "farms.manage",
  "disease.detect",
  "weather.view",
  "crop.plan",
  "assistant.use",
  "marketplace.buy",
  "marketplace.sell",
  "officer.panel",
  "org.panel",
  "admin.panel",
  "admin.users",
  "admin.roles",
  "admin.billing",
  "admin.content",
] as const;

export type PermissionKey = (typeof PERMISSION_KEYS)[number];

export type PermissionMap = Record<PermissionKey, boolean>;

export type PermissionGroupId =
  | "core"
  | "farming"
  | "marketplace"
  | "officer"
  | "org"
  | "admin";

export interface PermissionMeta {
  key: PermissionKey;
  group: PermissionGroupId;
  labelKey: string;
  descriptionKey: string;
}

export const PERMISSION_META: PermissionMeta[] = [
  {
    key: "dashboard.access",
    group: "core",
    labelKey: "admin.permDashboard",
    descriptionKey: "admin.permDashboardDesc",
  },
  {
    key: "farms.manage",
    group: "farming",
    labelKey: "admin.permFarms",
    descriptionKey: "admin.permFarmsDesc",
  },
  {
    key: "disease.detect",
    group: "farming",
    labelKey: "admin.permDisease",
    descriptionKey: "admin.permDiseaseDesc",
  },
  {
    key: "weather.view",
    group: "farming",
    labelKey: "admin.permWeather",
    descriptionKey: "admin.permWeatherDesc",
  },
  {
    key: "crop.plan",
    group: "farming",
    labelKey: "admin.permCropPlan",
    descriptionKey: "admin.permCropPlanDesc",
  },
  {
    key: "assistant.use",
    group: "core",
    labelKey: "admin.permAssistant",
    descriptionKey: "admin.permAssistantDesc",
  },
  {
    key: "marketplace.buy",
    group: "marketplace",
    labelKey: "admin.permMarketBuy",
    descriptionKey: "admin.permMarketBuyDesc",
  },
  {
    key: "marketplace.sell",
    group: "marketplace",
    labelKey: "admin.permMarketSell",
    descriptionKey: "admin.permMarketSellDesc",
  },
  {
    key: "officer.panel",
    group: "officer",
    labelKey: "admin.permOfficer",
    descriptionKey: "admin.permOfficerDesc",
  },
  {
    key: "org.panel",
    group: "org",
    labelKey: "admin.permOrg",
    descriptionKey: "admin.permOrgDesc",
  },
  {
    key: "admin.panel",
    group: "admin",
    labelKey: "admin.permAdminPanel",
    descriptionKey: "admin.permAdminPanelDesc",
  },
  {
    key: "admin.users",
    group: "admin",
    labelKey: "admin.permAdminUsers",
    descriptionKey: "admin.permAdminUsersDesc",
  },
  {
    key: "admin.roles",
    group: "admin",
    labelKey: "admin.permAdminRoles",
    descriptionKey: "admin.permAdminRolesDesc",
  },
  {
    key: "admin.billing",
    group: "admin",
    labelKey: "admin.permAdminBilling",
    descriptionKey: "admin.permAdminBillingDesc",
  },
  {
    key: "admin.content",
    group: "admin",
    labelKey: "admin.permAdminContent",
    descriptionKey: "admin.permAdminContentDesc",
  },
];

export const PERMISSION_GROUPS: {
  id: PermissionGroupId;
  labelKey: string;
}[] = [
  { id: "core", labelKey: "admin.permGroupCore" },
  { id: "farming", labelKey: "admin.permGroupFarming" },
  { id: "marketplace", labelKey: "admin.permGroupMarketplace" },
  { id: "officer", labelKey: "admin.permGroupOfficer" },
  { id: "org", labelKey: "admin.permGroupOrg" },
  { id: "admin", labelKey: "admin.permGroupAdmin" },
];

function perms(enabled: PermissionKey[]): PermissionMap {
  const set = new Set(enabled);
  return Object.fromEntries(
    PERMISSION_KEYS.map((key) => [key, set.has(key)])
  ) as PermissionMap;
}

export interface RoleSeed {
  role: PlatformRole;
  labelBn: string;
  labelEn: string;
  descriptionBn: string;
  descriptionEn: string;
  sortOrder: number;
  permissions: PermissionMap;
}

export const ROLE_SEEDS: RoleSeed[] = [
  {
    role: "farmer",
    labelBn: "কৃষক",
    labelEn: "Farmer",
    descriptionBn: "নিজের খামার, রোগ শনাক্তকরণ ও বাজার বিক্রি পরিচালনা করেন।",
    descriptionEn: "Manages own farms, disease detection, and marketplace selling.",
    sortOrder: 1,
    permissions: perms([
      "dashboard.access",
      "farms.manage",
      "disease.detect",
      "weather.view",
      "crop.plan",
      "assistant.use",
      "marketplace.sell",
      "marketplace.buy",
    ]),
  },
  {
    role: "farm_owner",
    labelBn: "খামার মালিক",
    labelEn: "Farm Owner",
    descriptionBn: "একাধিক খামার, শ্রমিক ও ফসল পরিকল্পনা পরিচালনা করেন।",
    descriptionEn: "Manages multiple farms, workers, and crop planning.",
    sortOrder: 2,
    permissions: perms([
      "dashboard.access",
      "farms.manage",
      "disease.detect",
      "weather.view",
      "crop.plan",
      "assistant.use",
      "marketplace.sell",
      "marketplace.buy",
    ]),
  },
  {
    role: "buyer",
    labelBn: "ক্রেতা",
    labelEn: "Buyer",
    descriptionBn: "মার্কেটপ্লেস থেকে ফসল কেনেন ও অর্ডার অনুসরণ করেন।",
    descriptionEn: "Buys produce on the marketplace and tracks orders.",
    sortOrder: 3,
    permissions: perms([
      "dashboard.access",
      "assistant.use",
      "marketplace.buy",
      "weather.view",
    ]),
  },
  {
    role: "expert",
    labelBn: "কৃষি বিশেষজ্ঞ",
    labelEn: "Expert",
    descriptionBn: "রোগ বিশ্লেষণ ও কৃষি পরামর্শ দেন।",
    descriptionEn: "Provides disease analysis and agricultural advisory.",
    sortOrder: 4,
    permissions: perms([
      "dashboard.access",
      "disease.detect",
      "weather.view",
      "crop.plan",
      "assistant.use",
      "marketplace.buy",
    ]),
  },
  {
    role: "company",
    labelBn: "কোম্পানি",
    labelEn: "Company",
    descriptionBn: "কৃষি ব্যবসা ও মাল্টি-ফার্ম পোর্টফোলিও পরিচালনা করে।",
    descriptionEn: "Runs agribusiness and multi-farm portfolio operations.",
    sortOrder: 5,
    permissions: perms([
      "dashboard.access",
      "assistant.use",
      "marketplace.buy",
      "marketplace.sell",
      "weather.view",
      "org.panel",
    ]),
  },
  {
    role: "ngo",
    labelBn: "এনজিও",
    labelEn: "NGO",
    descriptionBn: "একাধিক খামারের মনিটরিং ও রিপোর্ট এক্সপোর্ট করে।",
    descriptionEn: "Monitors multiple farms and exports portfolio reports.",
    sortOrder: 6,
    permissions: perms([
      "dashboard.access",
      "weather.view",
      "assistant.use",
      "org.panel",
    ]),
  },
  {
    role: "cooperative",
    labelBn: "সমবায় / কো-অপ",
    labelEn: "Cooperative",
    descriptionBn: "সদস্য খামার পোর্টফোলিও ও মাল্টি-ফার্ম রিপোর্ট পরিচালনা করে।",
    descriptionEn: "Manages member-farm portfolios and multi-farm reporting.",
    sortOrder: 7,
    permissions: perms([
      "dashboard.access",
      "weather.view",
      "assistant.use",
      "marketplace.sell",
      "org.panel",
    ]),
  },
  {
    role: "agriculture_officer",
    labelBn: "কৃষি কর্মকর্তা",
    labelEn: "Agriculture Officer",
    descriptionBn: "অঞ্চলভিত্তিক কৃষক সহায়তা, ঘোষণা ও প্রশিক্ষণ পরিচালনা করেন।",
    descriptionEn: "Manages regional farmer support, announcements, and training.",
    sortOrder: 8,
    permissions: perms([
      "dashboard.access",
      "officer.panel",
      "disease.detect",
      "weather.view",
      "assistant.use",
    ]),
  },
  {
    role: "super_admin",
    labelBn: "সুপার অ্যাডমিন",
    labelEn: "Super Admin",
    descriptionBn: "সম্পূর্ণ প্ল্যাটফর্ম অ্যাডমিন নিয়ন্ত্রণ ও রোল ব্যবস্থাপনা।",
    descriptionEn: "Full platform admin control and role management.",
    sortOrder: 9,
    permissions: perms([...PERMISSION_KEYS]),
  },
];

export const ROLE_SLUG_REGEX = /^[a-z][a-z0-9_]{1,31}$/;

export function emptyPermissionMap(): PermissionMap {
  return perms(["dashboard.access", "assistant.use"]);
}

export function normalizePermissions(
  raw: unknown,
  fallback: PermissionMap
): PermissionMap {
  const source =
    raw && typeof raw === "object" && !Array.isArray(raw)
      ? (raw as Record<string, unknown>)
      : {};

  return Object.fromEntries(
    PERMISSION_KEYS.map((key) => [
      key,
      typeof source[key] === "boolean" ? source[key] : fallback[key],
    ])
  ) as PermissionMap;
}

export function countEnabledPermissions(permissions: PermissionMap): number {
  return PERMISSION_KEYS.filter((key) => permissions[key]).length;
}
