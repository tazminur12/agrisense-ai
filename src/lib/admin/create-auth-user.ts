import { randomUUID } from "crypto";
import { createClient } from "@supabase/supabase-js";
import { confirmAuthUserEmail } from "@/lib/auth/confirm-email";
import { hashPassword } from "@/lib/auth/password";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { isSupabaseConfigured } from "@/lib/platform-demo";
import { createAdminClient } from "@/lib/supabase/admin";

export interface CreateAuthUserInput {
  email: string;
  password: string;
  fullName: string;
  phone: string;
  role: string;
}

/**
 * Creates an auth user.
 * - Prisma-only (DATABASE_URL): stores password hash on profiles
 * - Supabase: prefers service-role; falls back to anon signUp
 */
export async function createAuthUserForAdmin(
  input: CreateAuthUserInput
): Promise<{ userId: string } | { error: "email_taken" | "server_error" }> {
  if (!isSupabaseConfigured() && isDatabaseConfigured()) {
    try {
      const existing = await prisma.profile.findFirst({
        where: { email: input.email.trim().toLowerCase() },
        select: { id: true },
      });
      if (existing) return { error: "email_taken" };

      const userId = randomUUID();
      await prisma.profile.create({
        data: {
          id: userId,
          email: input.email.trim().toLowerCase(),
          phone: input.phone,
          fullName: input.fullName,
          role: input.role,
          status: "active",
          passwordHash: hashPassword(input.password),
        },
      });
      return { userId };
    } catch {
      return { error: "server_error" };
    }
  }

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
