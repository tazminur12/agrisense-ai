import { isBackendConfigured } from "@/lib/platform-demo";

export type ForgotPasswordErrorCode =
  | "invalid_request"
  | "supabase_not_configured"
  | "server_error"
  | "network_error";

export type ForgotPasswordResult =
  | { success: true; resetPath?: string }
  | { success: false; error: ForgotPasswordErrorCode };

export async function requestPasswordReset(
  identifier: string
): Promise<ForgotPasswordResult> {
  if (!isBackendConfigured()) {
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
      resetPath?: string;
      error?: ForgotPasswordErrorCode;
    };

    if (!response.ok) {
      return {
        success: false,
        error: data.error ?? "server_error",
      };
    }

    return { success: true, resetPath: data.resetPath };
  } catch {
    return { success: false, error: "network_error" };
  }
}

export async function resetPasswordWithToken(
  token: string,
  password: string
): Promise<{ success: true } | { success: false; error: string }> {
  try {
    const response = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password }),
      credentials: "same-origin",
    });

    const data = (await response.json()) as { ok?: boolean; error?: string };
    if (!response.ok) {
      return { success: false, error: data.error ?? "server_error" };
    }
    return { success: true };
  } catch {
    return { success: false, error: "network_error" };
  }
}
