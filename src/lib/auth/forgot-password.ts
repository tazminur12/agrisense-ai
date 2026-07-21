import { isSupabaseConfigured } from "@/lib/platform-demo";

export type ForgotPasswordErrorCode =
  | "invalid_request"
  | "supabase_not_configured"
  | "server_error"
  | "network_error";

export type ForgotPasswordResult =
  | { success: true }
  | { success: false; error: ForgotPasswordErrorCode };

export async function requestPasswordReset(
  identifier: string
): Promise<ForgotPasswordResult> {
  if (!isSupabaseConfigured()) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { success: true };
  }

  try {
    const response = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier }),
      credentials: "same-origin",
    });

    const data = (await response.json()) as {
      ok?: boolean;
      error?: ForgotPasswordErrorCode;
    };

    if (!response.ok) {
      return {
        success: false,
        error: data.error ?? "server_error",
      };
    }

    return { success: true };
  } catch {
    return { success: false, error: "network_error" };
  }
}
