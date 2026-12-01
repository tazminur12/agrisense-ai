import {
  mockOrgProfile,
  type OrgProfile,
} from "@/components/org/org-data";
import { isPlatformDemoMode } from "@/lib/platform-demo";
import type { AdminProfile, PlatformRole } from "@/types/admin";

const ORG_ROLES = new Set<PlatformRole>(["ngo", "cooperative", "company"]);

export function isOrgDevBypass(): boolean {
  if (process.env.NEXT_PUBLIC_ORG_DEV_BYPASS === "true") return true;
  if (isPlatformDemoMode()) return true;
  return false;
}

async function fetchSessionProfile(): Promise<AdminProfile | null> {
  try {
    const response = await fetch("/api/auth/profile", {
      credentials: "same-origin",
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { profile?: AdminProfile | null };
    return data.profile ?? null;
  } catch {
    return null;
  }
}

export async function checkOrgAccess(): Promise<{
  authorized: boolean;
  profile: OrgProfile | null;
}> {
  if (isOrgDevBypass()) {
    return { authorized: true, profile: mockOrgProfile };
  }

  const profile = await fetchSessionProfile();
  if (!profile || !ORG_ROLES.has(profile.role)) {
    return { authorized: false, profile: null };
  }

  return {
    authorized: true,
    profile: {
      ...mockOrgProfile,
      id: profile.id,
      role: profile.role as OrgProfile["role"],
      type:
        profile.role === "ngo"
          ? "ngo"
          : profile.role === "company"
            ? "company"
            : "cooperative",
      contactName: profile.fullName,
      email: profile.email,
    },
  };
}
