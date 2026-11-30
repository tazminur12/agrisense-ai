import { getSessionUserId } from "@/lib/auth/session";
import { isDatabaseConfigured } from "@/lib/prisma";
import { isSupabaseConfigured } from "@/lib/platform-demo";
import { createClient } from "@/lib/supabase/server";

export async function requireAuthUserId(): Promise<string | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return user?.id ?? null;
  }

  if (!isDatabaseConfigured()) {
    return null;
  }

  return getSessionUserId();
}
