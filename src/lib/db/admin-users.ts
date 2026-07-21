import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type {
  PlatformRole,
  SubscriptionPlan,
  UserStatus,
} from "@/types/admin";

export interface AdminUserDto {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  plan: SubscriptionPlan;
  status: UserStatus;
  joinedAt: string;
  avatarInitials: string;
  farmCount: number;
  ticketCount: number;
  districtBn: string;
  districtEn: string;
  lastActiveAt: string;
  aiDetectionsUsed: number;
  marketplaceOrders: number;
}

export interface AdminUserActivityDto {
  id: string;
  type: "login" | "disease" | "listing" | "ticket" | "payment";
  titleBn: string;
  titleEn: string;
  at: string;
}

export interface AdminUserFarmDto {
  id: string;
  name: string;
  location: string;
  landSize: number;
  landUnit: string;
  createdAt: string;
  diseaseReportCount: number;
}

export interface AdminUserListFilters {
  q?: string;
  role?: string;
  plan?: string;
  status?: string;
  tab?: "all" | "active" | "suspended" | "paid";
  page?: number;
  pageSize?: number;
}

export interface AdminUserListResult {
  users: AdminUserDto[];
  total: number;
  page: number;
  pageSize: number;
  stats: {
    total: number;
    active: number;
    suspended: number;
    paid: number;
  };
}

type ProfileWithCounts = Prisma.ProfileGetPayload<{
  include: {
    _count: {
      select: {
        farms: true;
        diseaseReports: true;
        marketplaceOrders: true;
        marketplaceListings: true;
      };
    };
  };
}>;

function initialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function splitLocation(location: string | null | undefined): {
  districtBn: string;
  districtEn: string;
} {
  const value = location?.trim() || "—";
  return { districtBn: value, districtEn: value };
}

function asPlan(value: string | null | undefined): SubscriptionPlan {
  if (value === "pro" || value === "enterprise" || value === "free") return value;
  return "free";
}

function asStatus(value: string | null | undefined): UserStatus {
  return value === "suspended" ? "suspended" : "active";
}

export function serializeAdminUser(profile: ProfileWithCounts): AdminUserDto {
  const name = profile.fullName?.trim() || profile.email || "User";
  const { districtBn, districtEn } = splitLocation(profile.location);
  const lastActive =
    profile.lastActiveAt?.toISOString() ??
    profile.updatedAt.toISOString();

  return {
    id: profile.id,
    name,
    email: profile.email ?? "",
    phone: profile.phone ?? "",
    role: profile.role,
    plan: asPlan(profile.plan),
    status: asStatus(profile.status),
    joinedAt: profile.createdAt.toISOString(),
    avatarInitials: initialsFromName(name),
    farmCount: profile._count.farms,
    ticketCount: 0,
    districtBn,
    districtEn,
    lastActiveAt: lastActive,
    aiDetectionsUsed: profile._count.diseaseReports,
    marketplaceOrders: profile._count.marketplaceOrders,
  };
}

const userInclude = {
  _count: {
    select: {
      farms: true,
      diseaseReports: true,
      marketplaceOrders: true,
      marketplaceListings: true,
    },
  },
} satisfies Prisma.ProfileInclude;

function buildWhere(filters: AdminUserListFilters): Prisma.ProfileWhereInput {
  const where: Prisma.ProfileWhereInput = {
    deletedAt: null,
    role: { not: "super_admin" },
  };

  const q = filters.q?.trim();
  if (q) {
    where.OR = [
      { fullName: { contains: q, mode: "insensitive" } },
      { email: { contains: q, mode: "insensitive" } },
      { phone: { contains: q } },
      { location: { contains: q, mode: "insensitive" } },
    ];
  }

  if (filters.role && filters.role !== "all") {
    where.role = filters.role;
  }

  if (filters.plan && filters.plan !== "all") {
    where.plan = filters.plan;
  }

  const tab = filters.tab ?? "all";
  if (tab === "active" || filters.status === "active") {
    where.status = "active";
  } else if (tab === "suspended" || filters.status === "suspended") {
    where.status = "suspended";
  } else if (tab === "paid") {
    where.plan = { in: ["pro", "enterprise"] };
  } else if (filters.status && filters.status !== "all") {
    where.status = filters.status;
  }

  return where;
}

export async function listAdminUsers(
  filters: AdminUserListFilters = {}
): Promise<AdminUserListResult> {
  const page = Math.max(1, filters.page ?? 1);
  const pageSize = Math.min(50, Math.max(1, filters.pageSize ?? 6));
  const where = buildWhere(filters);
  const baseWhere: Prisma.ProfileWhereInput = {
    deletedAt: null,
    role: { not: "super_admin" },
  };

  const [users, total, statsTotal, active, suspended, paid] = await Promise.all([
    prisma.profile.findMany({
      where,
      include: userInclude,
      orderBy: [{ lastActiveAt: "desc" }, { createdAt: "desc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.profile.count({ where }),
    prisma.profile.count({ where: baseWhere }),
    prisma.profile.count({ where: { ...baseWhere, status: "active" } }),
    prisma.profile.count({ where: { ...baseWhere, status: "suspended" } }),
    prisma.profile.count({
      where: { ...baseWhere, plan: { in: ["pro", "enterprise"] } },
    }),
  ]);

  return {
    users: users.map(serializeAdminUser),
    total,
    page,
    pageSize,
    stats: {
      total: statsTotal,
      active,
      suspended,
      paid,
    },
  };
}

export async function getAdminUserById(id: string): Promise<AdminUserDto | null> {
  const profile = await prisma.profile.findFirst({
    where: { id, deletedAt: null },
    include: userInclude,
  });
  if (!profile) return null;
  return serializeAdminUser(profile);
}

export async function getFarmsForAdminUser(
  userId: string
): Promise<AdminUserFarmDto[]> {
  const farms = await prisma.farm.findMany({
    where: { ownerId: userId },
    include: {
      _count: { select: { diseaseReports: true } },
    },
    orderBy: { updatedAt: "desc" },
  });

  return farms.map((farm) => ({
    id: farm.id,
    name: farm.name,
    location: farm.location,
    landSize: farm.landSize,
    landUnit: farm.landUnit,
    createdAt: farm.createdAt.toISOString(),
    diseaseReportCount: farm._count.diseaseReports,
  }));
}

export async function getActivitiesForAdminUser(
  userId: string,
  limit = 20
): Promise<AdminUserActivityDto[]> {
  const [diseases, listings, orders, profile] = await Promise.all([
    prisma.diseaseReport.findMany({
      where: { userId },
      orderBy: { detectedAt: "desc" },
      take: 10,
      select: {
        id: true,
        diseaseNameBn: true,
        diseaseNameEn: true,
        detectedAt: true,
      },
    }),
    prisma.marketplaceListing.findMany({
      where: { sellerId: userId },
      orderBy: { createdAt: "desc" },
      take: 8,
      select: {
        id: true,
        nameBn: true,
        nameEn: true,
        createdAt: true,
      },
    }),
    prisma.marketplaceOrder.findMany({
      where: { sellerId: userId },
      orderBy: { createdAt: "desc" },
      take: 8,
      select: {
        id: true,
        productNameBn: true,
        productNameEn: true,
        paymentStatus: true,
        createdAt: true,
        paidAt: true,
      },
    }),
    prisma.profile.findUnique({
      where: { id: userId },
      select: { createdAt: true, lastActiveAt: true, updatedAt: true },
    }),
  ]);

  const activities: AdminUserActivityDto[] = [];

  for (const d of diseases) {
    activities.push({
      id: `disease-${d.id}`,
      type: "disease",
      titleBn: `রোগ শনাক্ত: ${d.diseaseNameBn}`,
      titleEn: `Disease detected: ${d.diseaseNameEn}`,
      at: d.detectedAt.toISOString(),
    });
  }

  for (const l of listings) {
    activities.push({
      id: `listing-${l.id}`,
      type: "listing",
      titleBn: `মার্কেটপ্লেস লিস্টিং: ${l.nameBn}`,
      titleEn: `Marketplace listing: ${l.nameEn}`,
      at: l.createdAt.toISOString(),
    });
  }

  for (const o of orders) {
    const isPaid = o.paymentStatus === "paid";
    activities.push({
      id: `order-${o.id}`,
      type: isPaid ? "payment" : "listing",
      titleBn: isPaid
        ? `পেমেন্ট পেয়েছেন: ${o.productNameBn}`
        : `অর্ডার: ${o.productNameBn}`,
      titleEn: isPaid
        ? `Payment received: ${o.productNameEn}`
        : `Order: ${o.productNameEn}`,
      at: (o.paidAt ?? o.createdAt).toISOString(),
    });
  }

  if (profile) {
    const loginAt =
      profile.lastActiveAt?.toISOString() ?? profile.updatedAt.toISOString();
    activities.push({
      id: `login-${userId}`,
      type: "login",
      titleBn: "সাম্প্রতিক অ্যাকাউন্ট কার্যকলাপ",
      titleEn: "Recent account activity",
      at: loginAt,
    });
  }

  return activities
    .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
    .slice(0, limit);
}

export interface UpdateAdminUserInput {
  status?: UserStatus;
  plan?: SubscriptionPlan;
  role?: PlatformRole;
}

export async function updateAdminUser(
  id: string,
  input: UpdateAdminUserInput
): Promise<AdminUserDto | null> {
  const existing = await prisma.profile.findFirst({
    where: { id, deletedAt: null },
    select: { id: true, role: true },
  });
  if (!existing) return null;

  await prisma.profile.update({
    where: { id },
    data: {
      ...(input.status !== undefined ? { status: input.status } : {}),
      ...(input.plan !== undefined ? { plan: input.plan } : {}),
      ...(input.role !== undefined ? { role: input.role } : {}),
    },
  });

  return getAdminUserById(id);
}

export async function bulkUpdateAdminUserStatus(
  ids: string[],
  status: UserStatus
): Promise<number> {
  if (ids.length === 0) return 0;

  const result = await prisma.profile.updateMany({
    where: {
      id: { in: ids },
      deletedAt: null,
      role: { not: "super_admin" },
    },
    data: { status },
  });

  return result.count;
}

export async function softDeleteAdminUser(id: string): Promise<boolean> {
  const existing = await prisma.profile.findFirst({
    where: { id, deletedAt: null },
    select: { id: true, role: true, email: true, phone: true },
  });
  if (!existing) return false;
  if (existing.role === "super_admin") return false;

  await prisma.profile.update({
    where: { id },
    data: {
      deletedAt: new Date(),
      status: "suspended",
      // Free unique phone / email for future re-registration
      email: existing.email ? `deleted+${id}@removed.local` : null,
      phone: existing.phone ? `deleted_${id}` : null,
    },
  });

  return true;
}

export interface CreateAdminManagedUserInput {
  id: string;
  email: string;
  phone: string;
  fullName: string;
  role: string;
  plan: SubscriptionPlan;
  location?: string;
  status?: UserStatus;
}

export async function createAdminManagedUser(
  input: CreateAdminManagedUserInput
): Promise<AdminUserDto> {
  const profile = await prisma.profile.create({
    data: {
      id: input.id,
      email: input.email.trim().toLowerCase(),
      phone: input.phone.trim(),
      fullName: input.fullName.trim(),
      role: input.role,
      plan: input.plan,
      status: input.status ?? "active",
      location: input.location?.trim() || null,
      lastActiveAt: new Date(),
    },
    include: userInclude,
  });

  return serializeAdminUser(profile);
}

export async function touchLastActiveAt(userId: string): Promise<void> {
  await prisma.profile
    .update({
      where: { id: userId },
      data: { lastActiveAt: new Date() },
    })
    .catch(() => undefined);
}
