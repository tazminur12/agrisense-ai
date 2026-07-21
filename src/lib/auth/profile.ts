import { isSupabaseConfigured } from "@/lib/platform-demo";

export interface ApiUserProfile {
  id: string;
  role: string;
  fullName: string;
  email: string;
  phone: string | null;
  avatarUrl: string | null;
  location: string | null;
  bio: string | null;
  status: string;
  verificationStatus: string | null;
  createdAt: string;
}

export interface UpdateProfilePayload {
  fullName?: string;
  phone?: string;
  location?: string | null;
  bio?: string | null;
  avatarUrl?: string | null;
}

export type ProfileUpdateError =
  | "invalid_request"
  | "unauthorized"
  | "phone_taken"
  | "server_error"
  | "network_error";

export async function fetchCurrentProfile(): Promise<ApiUserProfile | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  try {
    const response = await fetch("/api/auth/profile", {
      credentials: "same-origin",
    });

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as { profile?: ApiUserProfile | null };
    return data.profile ?? null;
  } catch {
    return null;
  }
}

export async function updateCurrentProfile(
  payload: UpdateProfilePayload
): Promise<
  | { success: true; profile: ApiUserProfile }
  | { success: false; error: ProfileUpdateError }
> {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "server_error" };
  }

  try {
    const response = await fetch("/api/auth/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      credentials: "same-origin",
    });

    const data = (await response.json()) as {
      profile?: ApiUserProfile;
      error?: ProfileUpdateError;
    };

    if (!response.ok || !data.profile) {
      return {
        success: false,
        error: data.error ?? "server_error",
      };
    }

    return { success: true, profile: data.profile };
  } catch {
    return { success: false, error: "network_error" };
  }
}

export async function uploadAvatar(
  file: File
): Promise<
  | { success: true; avatarUrl: string }
  | { success: false; error: "unauthorized" | "server_error" | "network_error" }
> {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "server_error" };
  }

  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/auth/avatar", {
      method: "POST",
      body: formData,
      credentials: "same-origin",
    });

    const data = (await response.json()) as { avatarUrl?: string };

    if (!response.ok || !data.avatarUrl) {
      return { success: false, error: "server_error" };
    }

    return { success: true, avatarUrl: data.avatarUrl };
  } catch {
    return { success: false, error: "network_error" };
  }
}
