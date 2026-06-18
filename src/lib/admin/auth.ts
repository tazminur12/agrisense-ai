import { createClient } from "@/lib/supabase/client";
import { isPlatformDemoMode, isSupabaseConfigured } from "@/lib/platform-demo";
import type { AdminProfile, PlatformRole } from "@/types/admin";

export function isAdminDevBypass(): boolean {
  if (process.env.NEXT_PUBLIC_ADMIN_DEV_BYPASS === "true") return true;
  if (isPlatformDemoMode()) return true;
  if (!isSupabaseConfigured()) return true;
  return false;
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

    const role = profile.role as PlatformRole;
    if (role !== "super_admin") {
      return { authorized: false, profile: null };
    }

    return {
      authorized: true,
      profile: {
        id: profile.id,
        role,
        fullName: profile.full_name ?? user.email ?? "Admin",
        email: profile.email ?? user.email ?? "",
      },
    };
  } catch {
    return { authorized: false, profile: null };
  }
}
