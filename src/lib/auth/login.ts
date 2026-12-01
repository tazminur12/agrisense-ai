import {
  isSupabaseMissingAnonKey,
  isBackendConfigured,
} from "@/lib/platform-demo";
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

export type LoginErrorCode =
  | "invalid_credentials"
  | "invalid_request"
  | "supabase_not_configured"
  | "database_not_configured"
  | "server_error"
  | "network_error";

export type LoginResult =
  | { success: true; outcome: LoginResolution }
  | { success: false; error: LoginErrorCode };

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
    case "ngo":
    case "cooperative":
    case "company":
      return { kind: "redirect", href: "/org" };
    case "farmer":
    case "farm_owner":
    case "buyer":
    case "expert":
    default:
      return { kind: "redirect", href: "/dashboard" };
  }
}

function mockProfileFromIdentifier(identifier: string): UserLoginProfile {
  const id = identifier.trim().toLowerCase();

  if (id.includes("suspended")) {
    return { role: "farmer", status: "suspended" };
  }
  if (id.includes("rejected")) {
    return { role: "farmer", status: "rejected" };
  }
  if (
    id.includes("pending.officer") ||
    id.includes("officer.pending") ||
    id.includes("pending-officer")
  ) {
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
  if (id.includes("ngo")) {
    return { role: "ngo", status: "active" };
  }
  if (id.includes("coop") || id.includes("org")) {
    return { role: "cooperative", status: "active" };
  }
  if (id.includes("company")) {
    return { role: "company", status: "active" };
  }

  return { role: "farmer", status: "active" };
}

async function loginWithApi(
  identifier: string,
  password: string
): Promise<LoginResult> {
  try {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier, password }),
      credentials: "same-origin",
    });

    const data = (await response.json()) as {
      outcome?: LoginResolution;
      error?: LoginErrorCode;
    };

    if (!response.ok) {
      return {
        success: false,
        error: data.error ?? "server_error",
      };
    }

    if (!data.outcome) {
      return { success: false, error: "server_error" };
    }

    return { success: true, outcome: data.outcome };
  } catch {
    return { success: false, error: "network_error" };
  }
}

export async function authenticateAndResolveLogin(
  identifier: string,
  password: string
): Promise<LoginResult> {
  // Partial Supabase config (URL without key) is invalid
  if (isSupabaseMissingAnonKey()) {
    return { success: false, error: "supabase_not_configured" };
  }

  if (isBackendConfigured()) {
    return loginWithApi(identifier, password);
  }

  await new Promise((resolve) => setTimeout(resolve, 600));
  return {
    success: true,
    outcome: resolveLoginDestination(mockProfileFromIdentifier(identifier)),
  };
}

export function loginErrorTranslationKey(
  error: LoginErrorCode
):
  | "auth.toastInvalidCredentials"
  | "auth.toastError"
  | "auth.toastSupabaseNotConfigured" {
  switch (error) {
    case "invalid_credentials":
      return "auth.toastInvalidCredentials";
    case "supabase_not_configured":
    case "database_not_configured":
      return "auth.toastSupabaseNotConfigured";
    default:
      return "auth.toastError";
  }
}

export { EMAIL_REGEX };
