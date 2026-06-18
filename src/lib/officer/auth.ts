import { createClient } from "@/lib/supabase/client";
import { mockOfficerProfile } from "@/components/officer/officer-data";
import { isPlatformDemoMode, isSupabaseConfigured } from "@/lib/platform-demo";
import type { OfficerProfile } from "@/types/admin";

export function isOfficerDevBypass(): boolean {
  if (process.env.NEXT_PUBLIC_OFFICER_DEV_BYPASS === "true") return true;
  if (isPlatformDemoMode()) return true;
  if (!isSupabaseConfigured()) return true;
  return false;
}

export async function checkAgricultureOfficerAccess(): Promise<{
  authorized: boolean;
  profile: OfficerProfile | null;
}> {
  if (isOfficerDevBypass()) {
    return { authorized: true, profile: mockOfficerProfile };
  }

  try {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { authorized: false, profile: null };
    }

    const { data: profile, error } = await supabase
      .from("profiles")
      .select("id, role, full_name, email")
      .eq("id", user.id)
      .single();

    if (error || !profile) {
      return { authorized: false, profile: null };
    }

    if (profile.role !== "agriculture_officer") {
      return { authorized: false, profile: null };
    }

    return {
      authorized: true,
      profile: {
        id: profile.id,
        role: "agriculture_officer",
        fullName: profile.full_name ?? user.email ?? "Officer",
        email: profile.email ?? user.email ?? "",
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
  } catch {
    return { authorized: false, profile: null };
  }
}
