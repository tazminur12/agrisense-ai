import type { AdminRoleDto } from "@/lib/db/admin-roles";
import type {
  PermissionGroupId,
  PermissionKey,
  PermissionMap,
  PermissionMeta,
} from "@/lib/admin/role-permissions";

export type AdminRolesListResponse = {
  roles: AdminRoleDto[];
  stats: {
    totalRoles: number;
    activeRoles: number;
    totalUsers: number;
    assignedUsers: number;
  };
  catalog: {
    permissions: PermissionMeta[];
    groups: { id: PermissionGroupId; labelKey: string }[];
  };
};

export async function fetchAdminRoles(): Promise<AdminRolesListResponse> {
  const response = await fetch("/api/admin/roles", {
    credentials: "same-origin",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("failed_to_load_roles");
  }

  return (await response.json()) as AdminRolesListResponse;
}

export async function patchAdminRoleApi(
  role: string,
  patch: {
    isActive?: boolean;
    labelBn?: string;
    labelEn?: string;
    descriptionBn?: string;
    descriptionEn?: string;
    permissions?: PermissionMap;
    reset?: true;
  }
): Promise<AdminRoleDto> {
  const response = await fetch(`/api/admin/roles/${role}`, {
    method: "PATCH",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as
      | { error?: string }
      | null;
    throw new Error(data?.error ?? "failed_to_update_role");
  }

  const data = (await response.json()) as { role: AdminRoleDto };
  return data.role;
}

export type CreateAdminRolePayload = {
  role: string;
  labelBn: string;
  labelEn: string;
  descriptionBn: string;
  descriptionEn: string;
  isActive?: boolean;
  copyFrom?: string;
};

export async function createAdminRoleApi(
  payload: CreateAdminRolePayload
): Promise<AdminRoleDto> {
  const response = await fetch("/api/admin/roles", {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as
      | { error?: string }
      | null;
    throw new Error(data?.error ?? "failed_to_create_role");
  }

  const data = (await response.json()) as { role: AdminRoleDto };
  return data.role;
}

export async function deleteAdminRoleApi(role: string): Promise<void> {
  const response = await fetch(`/api/admin/roles/${role}`, {
    method: "DELETE",
    credentials: "same-origin",
  });

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as
      | { error?: string }
      | null;
    throw new Error(data?.error ?? "failed_to_delete_role");
  }
}

export type { PermissionKey, PermissionMap, AdminRoleDto };
