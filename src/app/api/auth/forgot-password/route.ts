import { createHash, randomBytes } from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { resolveEmailFromIdentifier } from "@/lib/auth/identifiers";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/platform-demo";

const forgotBodySchema = z.object({
  identifier: z.string().min(1),
});

export type ForgotPasswordApiError =
  | "invalid_request"
  | "supabase_not_configured"
  | "server_error";

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function POST(request: Request) {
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
    // Prisma-only password reset (no email provider required)
    if (!isSupabaseConfigured()) {
      if (!isDatabaseConfigured()) {
        return NextResponse.json(
          { error: "supabase_not_configured" satisfies ForgotPasswordApiError },
          { status: 503 }
        );
      }

      const email = await resolveEmailFromIdentifier(parsed.data.identifier);
      const normalized = parsed.data.identifier.trim().toLowerCase();

      const profile = await prisma.profile.findFirst({
        where: {
          deletedAt: null,
          OR: [
            ...(email ? [{ email }] : []),
            { email: normalized },
            { phone: parsed.data.identifier.trim() },
          ],
        },
        select: { id: true },
      });

      // Always return ok to avoid account enumeration; include resetPath only if found
      if (!profile) {
        return NextResponse.json({ ok: true });
      }

      const rawToken = randomBytes(32).toString("hex");
      const expires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

      await prisma.profile.update({
        where: { id: profile.id },
        data: {
          passwordResetToken: hashToken(rawToken),
          passwordResetExpires: expires,
        },
      });

      const resetPath = `/reset-password?token=${rawToken}`;
      return NextResponse.json({ ok: true, resetPath });
    }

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
