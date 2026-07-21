import { createClient } from "@supabase/supabase-js";
import { confirmAuthUserEmail } from "@/lib/auth/confirm-email";
import { createAdminClient } from "@/lib/supabase/admin";

export interface CreateAuthUserInput {
  email: string;
  password: string;
  fullName: string;
  phone: string;
  role: string;
}

/**
 * Creates a Supabase Auth user without touching the admin browser session.
 * Prefers service-role admin API; falls back to anon signUp + SQL confirm.
 */
export async function createAuthUserForAdmin(
  input: CreateAuthUserInput
): Promise<{ userId: string } | { error: "email_taken" | "server_error" }> {
  const admin = createAdminClient();

  if (admin) {
    const { data, error } = await admin.auth.admin.createUser({
      email: input.email,
      password: input.password,
      email_confirm: true,
      user_metadata: {
        phone: input.phone,
        full_name: input.fullName,
        role: input.role,
      },
    });

    if (error || !data.user) {
      const message = error?.message?.toLowerCase() ?? "";
      if (
        message.includes("already") ||
        message.includes("registered") ||
        message.includes("exists")
      ) {
        return { error: "email_taken" };
      }
      return { error: "server_error" };
    }

    return { userId: data.user.id };
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anon) {
    return { error: "server_error" };
  }

  // Cookie-less client so admin session is not replaced.
  const supabase = createClient(url, anon, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  const { data, error } = await supabase.auth.signUp({
    email: input.email,
    password: input.password,
    options: {
      data: {
        phone: input.phone,
        full_name: input.fullName,
        role: input.role,
      },
    },
  });

  if (error || !data.user) {
    const message = error?.message?.toLowerCase() ?? "";
    if (message.includes("already registered")) {
      return { error: "email_taken" };
    }
    return { error: "server_error" };
  }

  await confirmAuthUserEmail(data.user.id);
  return { userId: data.user.id };
}
