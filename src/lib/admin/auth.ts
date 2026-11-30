import { isPlatformDemoMode } from "@/lib/platform-demo";
import type { AdminProfile, PlatformRole } from "@/types/admin";

/** Explicit bypass only — never auto-open admin in production Prisma mode. */
export function isAdminDevBypass(): boolean {
  if (process.env.NEXT_PUBLIC_ADMIN_DEV_BYPASS === "true") return true;
  if (isPlatformDemoMode()) return true;
  return false;
}

async function fetchSessionProfile(): Promise<AdminProfile | null> {
  try {
    const response = await fetch("/api/auth/profile", {
      credentials: "same-origin",
    });

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as { profile?: AdminProfile | null };
    return data.profile ?? null;
  } catch {
    return null;
  }
}

export async function checkSuperAdminAccess(): Promise<{
  authorized: boolean;
  profile: AdminProfile | null;
}> {
  if (isAdminDevBypass()) {
    return {
      authorized: true,
      profile: {
        id: "dev-admin",
        role: "super_admin",
        fullName: "Dev Super Admin",
        email: "admin@agrisense.local",
      },
    };
  }

  const profile = await fetchSessionProfile();

  if (!profile || profile.role !== "super_admin") {
    return { authorized: false, profile: null };
  }

  return {
    authorized: true,
    profile: {
      id: profile.id,
      role: profile.role as PlatformRole,
      fullName: profile.fullName,
      email: profile.email,
    },
  };
}
