import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/platform-demo";
import type { PlatformRole } from "@/types/admin";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type AccountStatus = "active" | "suspended" | "rejected";

export type OfficerVerificationStatus = "pending" | "approved" | "rejected";

export interface UserLoginProfile {
  role: PlatformRole;
  status: AccountStatus;
  verification_status?: OfficerVerificationStatus;
}

export type LoginResolution =
  | { kind: "redirect"; href: string }
  | { kind: "pending_officer" }
  | { kind: "suspended" }
  | { kind: "rejected" };

export function resolveLoginDestination(profile: UserLoginProfile): LoginResolution {
  if (profile.status === "suspended") {
    return { kind: "suspended" };
  }
  if (profile.status === "rejected") {
    return { kind: "rejected" };
  }
  if (
    profile.role === "agriculture_officer" &&
    profile.verification_status === "pending"
  ) {
    return { kind: "pending_officer" };
  }

  switch (profile.role) {
    case "super_admin":
      return { kind: "redirect", href: "/admin" };
    case "agriculture_officer":
      return { kind: "redirect", href: "/officer" };
    case "farmer":
    case "farm_owner":
    case "buyer":
    case "expert":
    case "company":
    default:
      return { kind: "redirect", href: "/dashboard" };
  }
}

/**
 * Mock profile lookup for demo / local dev before Supabase profiles are wired.
 * Use identifier hints: admin@, officer@, pending.officer@, suspended@, rejected@, buyer@
 */
function mockProfileFromIdentifier(identifier: string): UserLoginProfile {
  const id = identifier.trim().toLowerCase();

  if (id.includes("suspended")) {
    return { role: "farmer", status: "suspended" };
  }
  if (id.includes("rejected")) {
    return { role: "farmer", status: "rejected" };
  }
  if (id.includes("pending.officer") || id.includes("officer.pending") || id.includes("pending-officer")) {
    return {
      role: "agriculture_officer",
      status: "active",
      verification_status: "pending",
    };
  }
  if (id.includes("admin")) {
    return { role: "super_admin", status: "active" };
  }
  if (id.includes("officer")) {
    return {
      role: "agriculture_officer",
      status: "active",
      verification_status: "approved",
    };
  }
  if (id.includes("buyer")) {
    return { role: "buyer", status: "active" };
  }

  return { role: "farmer", status: "active" };
}

async function fetchSupabaseProfile(
  identifier: string,
  password: string
): Promise<UserLoginProfile | null> {
  if (!isSupabaseConfigured() || !EMAIL_REGEX.test(identifier.trim())) {
    return null;
  }

  try {
    const supabase = createClient();
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email: identifier.trim(),
      password,
    });

    if (authError || !authData.user) {
      return null;
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role, status, verification_status")
      .eq("id", authData.user.id)
      .single();

    if (profileError || !profile) {
      return { role: "farmer", status: "active" };
    }

    return {
      role: (profile.role as PlatformRole) ?? "farmer",
      status: (profile.status as AccountStatus) ?? "active",
      verification_status: profile.verification_status as
        | OfficerVerificationStatus
        | undefined,
    };
  } catch {
    return null;
  }
}

export async function authenticateAndResolveLogin(
  identifier: string,
  password: string
): Promise<LoginResolution> {
  await new Promise((resolve) => setTimeout(resolve, 900));

  const supabaseProfile = await fetchSupabaseProfile(identifier, password);
  const profile = supabaseProfile ?? mockProfileFromIdentifier(identifier);

  return resolveLoginDestination(profile);
}
