import { NextResponse } from "next/server";
import { clearSessionCookieOnResponse } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/platform-demo";

export async function POST() {
  const response = NextResponse.json({ ok: true });

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      await supabase.auth.signOut();
    } catch {
      return NextResponse.json({ ok: false }, { status: 500 });
    }
  }

  return clearSessionCookieOnResponse(response);
}
