import { mockOfficerProfile } from "@/components/officer/officer-data";
import { isPlatformDemoMode, isSupabaseConfigured } from "@/lib/platform-demo";
import type { AdminProfile, OfficerProfile } from "@/types/admin";

export function isOfficerDevBypass(): boolean {
  if (process.env.NEXT_PUBLIC_OFFICER_DEV_BYPASS === "true") return true;
  if (isPlatformDemoMode()) return true;
  if (!isSupabaseConfigured()) return true;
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

export async function checkAgricultureOfficerAccess(): Promise<{
  authorized: boolean;
  profile: OfficerProfile | null;
}> {
  if (isOfficerDevBypass()) {
    return { authorized: true, profile: mockOfficerProfile };
  }

  const profile = await fetchSessionProfile();

  if (!profile || profile.role !== "agriculture_officer") {
    return { authorized: false, profile: null };
  }

  return {
    authorized: true,
    profile: {
      id: profile.id,
      role: "agriculture_officer",
      fullName: profile.fullName,
      email: profile.email,
      designationBn: mockOfficerProfile.designationBn,
      designationEn: mockOfficerProfile.designationEn,
      regionBn: mockOfficerProfile.regionBn,
      regionEn: mockOfficerProfile.regionEn,
      upazilaBn: mockOfficerProfile.upazilaBn,
      upazilaEn: mockOfficerProfile.upazilaEn,
      phone: mockOfficerProfile.phone,
      certified: mockOfficerProfile.certified,
    },
  };
}
