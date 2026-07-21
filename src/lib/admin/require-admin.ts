import { NextResponse } from "next/server";
import { requireAuthUserId } from "@/lib/auth/require-user";
import { findAdminProfileById } from "@/lib/db/profile";
import { isDatabaseConfigured } from "@/lib/prisma";
import { isPlatformDemoMode, isSupabaseConfigured } from "@/lib/platform-demo";

export type AdminApiError =
  | "server_not_configured"
  | "unauthorized"
  | "forbidden"
  | "invalid_request"
  | "user_not_found"
  | "cannot_modify_self"
  | "cannot_modify_admin"
  | "server_error";

export function adminConfigError() {
  if (!isSupabaseConfigured() || !isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "server_not_configured" satisfies AdminApiError },
      { status: 503 }
    );
  }
  return null;
}

function isAdminDevBypassServer(): boolean {
  if (process.env.NEXT_PUBLIC_ADMIN_DEV_BYPASS === "true") return true;
  if (isPlatformDemoMode()) return true;
  if (!isSupabaseConfigured()) return true;
  return false;
}

/**
 * Ensures the caller is an authenticated super_admin (or local/dev bypass).
 */
export async function requireSuperAdmin() {
  const configError = adminConfigError();
  if (configError) {
    return { error: configError } as const;
  }

  if (isAdminDevBypassServer()) {
    return {
      adminId: "dev-admin",
      bypass: true as const,
    };
  }

  const userId = await requireAuthUserId();
  if (!userId) {
    return {
      error: NextResponse.json(
        { error: "unauthorized" satisfies AdminApiError },
        { status: 401 }
      ),
    } as const;
  }

  const profile = await findAdminProfileById(userId);
  if (!profile || profile.role !== "super_admin") {
    return {
      error: NextResponse.json(
        { error: "forbidden" satisfies AdminApiError },
        { status: 403 }
      ),
    } as const;
  }

  if (profile.status === "suspended" || profile.deletedAt) {
    return {
      error: NextResponse.json(
        { error: "forbidden" satisfies AdminApiError },
        { status: 403 }
      ),
    } as const;
  }

  return { adminId: userId, bypass: false as const };
}

export function adminServerError() {
  return NextResponse.json(
    { error: "server_error" satisfies AdminApiError },
    { status: 500 }
  );
}
