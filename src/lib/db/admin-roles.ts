import { prisma } from "@/lib/prisma";
import {
  ROLE_SEEDS,
  ROLE_SLUG_REGEX,
  countEnabledPermissions,
  emptyPermissionMap,
  normalizePermissions,
  type PermissionMap,
} from "@/lib/admin/role-permissions";
import type { PlatformRole } from "@/types/admin";

export interface AdminRoleDto {
  role: string;
  labelBn: string;
  labelEn: string;
  descriptionBn: string;
  descriptionEn: string;
  isSystem: boolean;
  isActive: boolean;
  sortOrder: number;
  permissions: PermissionMap;
  enabledPermissionCount: number;
  totalPermissionCount: number;
  userCount: number;
  updatedAt: string;
}

const SYSTEM_ROLES = new Set(ROLE_SEEDS.map((s) => s.role));

export { ROLE_SLUG_REGEX };

export function isSystemRole(role: string): boolean {
  return SYSTEM_ROLES.has(role as PlatformRole);
}

async function ensureRoleConfigsSeeded(): Promise<void> {
  const count = await prisma.roleConfig.count();
  if (count > 0) return;
  await upsertRoleConfigsFromSeeds();
}

/** Idempotent upsert of all ROLE_SEEDS into role_configs (safe for staging/demo seed). */
export async function upsertRoleConfigsFromSeeds(): Promise<number> {
  let written = 0;
  for (const seed of ROLE_SEEDS) {
    await prisma.roleConfig.upsert({
      where: { role: seed.role },
      create: {
        role: seed.role,
        labelBn: seed.labelBn,
        labelEn: seed.labelEn,
        descriptionBn: seed.descriptionBn,
        descriptionEn: seed.descriptionEn,
        isSystem: true,
        isActive: true,
        sortOrder: seed.sortOrder,
        permissions: seed.permissions,
      },
      update: {
        labelBn: seed.labelBn,
        labelEn: seed.labelEn,
        descriptionBn: seed.descriptionBn,
        descriptionEn: seed.descriptionEn,
        isSystem: true,
        sortOrder: seed.sortOrder,
        permissions: seed.permissions,
      },
    });
    written += 1;
  }
  return written;
}

async function userCountsByRole(): Promise<Record<string, number>> {
  const rows = await prisma.profile.groupBy({
    by: ["role"],
    where: { deletedAt: null },
    _count: { _all: true },
  });

  return Object.fromEntries(rows.map((row) => [row.role, row._count._all]));
}

function fallbackPermissionsFor(role: string): PermissionMap {
  const seed = ROLE_SEEDS.find((s) => s.role === role);
  return seed?.permissions ?? emptyPermissionMap();
}

function serializeRole(
  row: {
    role: string;
    labelBn: string;
    labelEn: string;
    descriptionBn: string;
    descriptionEn: string;
    isSystem: boolean;
    isActive: boolean;
    sortOrder: number;
    permissions: unknown;
    updatedAt: Date;
  },
  userCount: number
): AdminRoleDto {
  const permissions = normalizePermissions(
    row.permissions,
    fallbackPermissionsFor(row.role)
  );
  return {
    role: row.role,
    labelBn: row.labelBn,
    labelEn: row.labelEn,
    descriptionBn: row.descriptionBn,
    descriptionEn: row.descriptionEn,
    isSystem: row.isSystem,
    isActive: row.isActive,
    sortOrder: row.sortOrder,
    permissions,
    enabledPermissionCount: countEnabledPermissions(permissions),
    totalPermissionCount: Object.keys(fallbackPermissionsFor(row.role)).length,
    userCount,
    updatedAt: row.updatedAt.toISOString(),
  };
}

export async function listAdminRoles(): Promise<{
  roles: AdminRoleDto[];
  stats: {
    totalRoles: number;
    activeRoles: number;
    totalUsers: number;
    assignedUsers: number;
  };
}> {
  await ensureRoleConfigsSeeded();

  const [rows, counts] = await Promise.all([
    prisma.roleConfig.findMany({ orderBy: { sortOrder: "asc" } }),
    userCountsByRole(),
  ]);

  const roles = rows.map((row) => serializeRole(row, counts[row.role] ?? 0));

  const assignedUsers = roles.reduce((sum, role) => sum + role.userCount, 0);

  return {
    roles,
    stats: {
      totalRoles: roles.length,
      activeRoles: roles.filter((r) => r.isActive).length,
      totalUsers: Object.values(counts).reduce((a, b) => a + b, 0),
      assignedUsers,
    },
  };
}

export async function getAdminRole(
  role: string
): Promise<AdminRoleDto | null> {
  await ensureRoleConfigsSeeded();

  const row = await prisma.roleConfig.findUnique({ where: { role } });
  if (!row) return null;

  const counts = await userCountsByRole();
  return serializeRole(row, counts[role] ?? 0);
}

export interface CreateAdminRoleInput {
  role: string;
  labelBn: string;
  labelEn: string;
  descriptionBn: string;
  descriptionEn: string;
  isActive?: boolean;
  permissions?: PermissionMap;
  copyFrom?: string;
}

export async function createAdminRole(
  input: CreateAdminRoleInput
): Promise<AdminRoleDto> {
  await ensureRoleConfigsSeeded();

  const slug = input.role.trim().toLowerCase();
  if (!ROLE_SLUG_REGEX.test(slug)) {
    throw new Error("invalid_role_slug");
  }
  if (isSystemRole(slug)) {
    throw new Error("role_reserved");
  }

  const existing = await prisma.roleConfig.findUnique({ where: { role: slug } });
  if (existing) {
    throw new Error("role_taken");
  }

  let permissions = emptyPermissionMap();
  if (input.copyFrom) {
    const source = await prisma.roleConfig.findUnique({
      where: { role: input.copyFrom },
    });
    if (source) {
      permissions = normalizePermissions(
        source.permissions,
        fallbackPermissionsFor(input.copyFrom)
      );
      if (input.copyFrom === "super_admin") {
        permissions = {
          ...permissions,
          "admin.panel": false,
          "admin.users": false,
          "admin.roles": false,
          "admin.billing": false,
          "admin.content": false,
        };
      }
    }
  } else if (input.permissions) {
    permissions = normalizePermissions(input.permissions, emptyPermissionMap());
  }

  const maxSort = await prisma.roleConfig.aggregate({
    _max: { sortOrder: true },
  });
  const sortOrder = (maxSort._max.sortOrder ?? 0) + 1;

  await prisma.roleConfig.create({
    data: {
      role: slug,
      labelBn: input.labelBn.trim(),
      labelEn: input.labelEn.trim(),
      descriptionBn: input.descriptionBn.trim(),
      descriptionEn: input.descriptionEn.trim(),
      isSystem: false,
      isActive: input.isActive ?? true,
      sortOrder,
      permissions,
    },
  });

  const created = await getAdminRole(slug);
  if (!created) throw new Error("server_error");
  return created;
}

export interface UpdateAdminRoleInput {
  isActive?: boolean;
  labelBn?: string;
  labelEn?: string;
  descriptionBn?: string;
  descriptionEn?: string;
  permissions?: PermissionMap;
}

export async function updateAdminRole(
  role: string,
  input: UpdateAdminRoleInput
): Promise<AdminRoleDto | null> {
  await ensureRoleConfigsSeeded();

  const existing = await prisma.roleConfig.findUnique({ where: { role } });
  if (!existing) return null;

  if (role === "super_admin" && input.isActive === false) {
    throw new Error("cannot_deactivate_super_admin");
  }

  const nextPermissions =
    input.permissions !== undefined
      ? normalizePermissions(
          input.permissions,
          fallbackPermissionsFor(role)
        )
      : undefined;

  if (role === "super_admin" && nextPermissions) {
    for (const key of Object.keys(nextPermissions) as (keyof PermissionMap)[]) {
      nextPermissions[key] = true;
    }
  }

  await prisma.roleConfig.update({
    where: { role },
    data: {
      ...(input.isActive !== undefined ? { isActive: input.isActive } : {}),
      ...(input.labelBn !== undefined ? { labelBn: input.labelBn.trim() } : {}),
      ...(input.labelEn !== undefined ? { labelEn: input.labelEn.trim() } : {}),
      ...(input.descriptionBn !== undefined
        ? { descriptionBn: input.descriptionBn.trim() }
        : {}),
      ...(input.descriptionEn !== undefined
        ? { descriptionEn: input.descriptionEn.trim() }
        : {}),
      ...(nextPermissions !== undefined ? { permissions: nextPermissions } : {}),
    },
  });

  return getAdminRole(role);
}

export async function resetAdminRolePermissions(
  role: string
): Promise<AdminRoleDto | null> {
  const seed = ROLE_SEEDS.find((s) => s.role === role);
  if (seed) {
    return updateAdminRole(role, {
      permissions: seed.permissions,
      descriptionBn: seed.descriptionBn,
      descriptionEn: seed.descriptionEn,
      labelBn: seed.labelBn,
      labelEn: seed.labelEn,
      isActive: true,
    });
  }

  return updateAdminRole(role, {
    permissions: emptyPermissionMap(),
    isActive: true,
  });
}

export async function deleteAdminRole(role: string): Promise<void> {
  await ensureRoleConfigsSeeded();

  if (isSystemRole(role)) {
    throw new Error("cannot_delete_system_role");
  }

  const existing = await prisma.roleConfig.findUnique({ where: { role } });
  if (!existing) {
    throw new Error("role_not_found");
  }

  const users = await prisma.profile.count({
    where: { role, deletedAt: null },
  });
  if (users > 0) {
    throw new Error("role_in_use");
  }

  await prisma.roleConfig.delete({ where: { role } });
}

export async function findActiveRoleSlug(role: string): Promise<string | null> {
  await ensureRoleConfigsSeeded();
  const row = await prisma.roleConfig.findFirst({
    where: { role, isActive: true },
    select: { role: true },
  });
  return row?.role ?? null;
}
