import { isSupabaseConfigured } from "@/lib/platform-demo";

export type RegisterErrorCode =
  | "invalid_request"
  | "email_taken"
  | "phone_taken"
  | "supabase_not_configured"
  | "database_not_configured"
  | "server_error"
  | "network_error";

export type RegisterResult =
  | { success: true; needsEmailConfirmation: boolean }
  | { success: false; error: RegisterErrorCode };

export interface RegisterPayload {
  fullName: string;
  phone: string;
  email: string;
  password: string;
  role: "farmer" | "farm_owner" | "buyer" | "expert";
}

export async function registerAccount(
  payload: RegisterPayload
): Promise<RegisterResult> {
  if (!isSupabaseConfigured()) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { success: true, needsEmailConfirmation: false };
  }

  try {
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      credentials: "same-origin",
    });

    const data = (await response.json()) as {
      ok?: boolean;
      needsEmailConfirmation?: boolean;
      error?: RegisterErrorCode;
    };

    if (!response.ok) {
      return {
        success: false,
        error: data.error ?? "server_error",
      };
    }

    return {
      success: true,
      needsEmailConfirmation: Boolean(data.needsEmailConfirmation),
    };
  } catch {
    return { success: false, error: "network_error" };
  }
}

export function registerErrorTranslationKey(
  error: RegisterErrorCode
):
  | "auth.toastEmailTaken"
  | "auth.toastPhoneTaken"
  | "auth.toastSupabaseNotConfigured"
  | "auth.toastError" {
  switch (error) {
    case "email_taken":
      return "auth.toastEmailTaken";
    case "phone_taken":
      return "auth.toastPhoneTaken";
    case "supabase_not_configured":
    case "database_not_configured":
      return "auth.toastSupabaseNotConfigured";
    default:
      return "auth.toastError";
  }
}
