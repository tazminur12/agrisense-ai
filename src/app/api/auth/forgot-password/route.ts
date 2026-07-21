import { NextResponse } from "next/server";
import { z } from "zod";
import { resolveEmailFromIdentifier } from "@/lib/auth/identifiers";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/platform-demo";

const forgotBodySchema = z.object({
  identifier: z.string().min(1),
});

export type ForgotPasswordApiError =
  | "invalid_request"
  | "supabase_not_configured"
  | "server_error";

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "supabase_not_configured" satisfies ForgotPasswordApiError },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "invalid_request" satisfies ForgotPasswordApiError },
      { status: 400 }
    );
  }

  const parsed = forgotBodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "invalid_request" satisfies ForgotPasswordApiError },
      { status: 400 }
    );
  }

  try {
    const email = await resolveEmailFromIdentifier(parsed.data.identifier);

    if (email) {
      const supabase = await createClient();
      const origin = new URL(request.url).origin;

      await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${origin}/login`,
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "server_error" satisfies ForgotPasswordApiError },
      { status: 500 }
    );
  }
}
