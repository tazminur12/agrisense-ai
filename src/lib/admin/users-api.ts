import type {
  AdminUserActivityDto,
  AdminUserDto,
  AdminUserFarmDto,
  AdminUserListResult,
} from "@/lib/db/admin-users";
import type { SubscriptionPlan, UserStatus } from "@/types/admin";

export type AdminUsersListParams = {
  q?: string;
  role?: string;
  plan?: string;
  status?: string;
  tab?: "all" | "active" | "suspended" | "paid";
  page?: number;
  pageSize?: number;
};

export type AdminUserDetailResponse = {
  user: AdminUserDto;
  farms: AdminUserFarmDto[];
  activities: AdminUserActivityDto[];
};

async function parseJson<T>(response: Response): Promise<T> {
  return (await response.json()) as T;
}

export async function fetchAdminUsers(
  params: AdminUsersListParams = {}
): Promise<AdminUserListResult> {
  const search = new URLSearchParams();
  if (params.q) search.set("q", params.q);
  if (params.role && params.role !== "all") search.set("role", params.role);
  if (params.plan && params.plan !== "all") search.set("plan", params.plan);
  if (params.status && params.status !== "all") {
    search.set("status", params.status);
  }
  if (params.tab && params.tab !== "all") search.set("tab", params.tab);
  if (params.page) search.set("page", String(params.page));
  if (params.pageSize) search.set("pageSize", String(params.pageSize));

  const qs = search.toString();
  const response = await fetch(`/api/admin/users${qs ? `?${qs}` : ""}`, {
    credentials: "same-origin",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("failed_to_load_users");
  }

  return parseJson<AdminUserListResult>(response);
}

export async function fetchAdminUserDetail(
  id: string
): Promise<AdminUserDetailResponse> {
  const response = await fetch(`/api/admin/users/${id}`, {
    credentials: "same-origin",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      response.status === 404 ? "user_not_found" : "failed_to_load_user"
    );
  }

  return parseJson<AdminUserDetailResponse>(response);
}

export async function patchAdminUserApi(
  id: string,
  patch: {
    status?: UserStatus;
    plan?: SubscriptionPlan;
    role?: string;
  }
): Promise<AdminUserDto> {
  const response = await fetch(`/api/admin/users/${id}`, {
    method: "PATCH",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as
      | { error?: string }
      | null;
    throw new Error(data?.error ?? "failed_to_update_user");
  }

  const data = await parseJson<{ user: AdminUserDto }>(response);
  return data.user;
}

export async function deleteAdminUserApi(id: string): Promise<void> {
  const response = await fetch(`/api/admin/users/${id}`, {
    method: "DELETE",
    credentials: "same-origin",
  });

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as
      | { error?: string }
      | null;
    throw new Error(data?.error ?? "failed_to_delete_user");
  }
}

export async function bulkAdminUsersApi(
  action: "suspend" | "reactivate",
  ids: string[]
): Promise<number> {
  const response = await fetch("/api/admin/users/bulk", {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, ids }),
  });

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as
      | { error?: string }
      | null;
    throw new Error(data?.error ?? "failed_bulk_update");
  }

  const data = await parseJson<{ updated: number }>(response);
  return data.updated;
}

export type CreateAdminUserPayload = {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  role: string;
  plan: SubscriptionPlan;
  location?: string;
  status: UserStatus;
};

export async function createAdminUserApi(
  payload: CreateAdminUserPayload
): Promise<AdminUserDto> {
  const response = await fetch("/api/admin/users", {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as
      | { error?: string }
      | null;
    throw new Error(data?.error ?? "failed_to_create_user");
  }

  const data = await parseJson<{ user: AdminUserDto }>(response);
  return data.user;
}
