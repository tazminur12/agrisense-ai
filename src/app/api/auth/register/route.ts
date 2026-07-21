import { NextResponse } from "next/server";
import { z } from "zod";
import {
  normalizeEmail,
  normalizePhone,
  PHONE_REGEX,
} from "@/lib/auth/identifiers";
import {
  findProfileByEmail,
  findProfileByPhone,
  upsertProfile,
} from "@/lib/db/profile";
import { isDatabaseConfigured } from "@/lib/prisma";
import { confirmAuthUserEmail } from "@/lib/auth/confirm-email";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/platform-demo";
import type { UserRole } from "@/types";

const registerBodySchema = z.object({
  fullName: z.string().min(2),
  phone: z.string().regex(PHONE_REGEX),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["farmer", "farm_owner", "buyer", "expert"]),
});

export type RegisterApiError =
  | "invalid_request"
  | "email_taken"
  | "phone_taken"
  | "supabase_not_configured"
  | "database_not_configured"
  | "server_error";

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "supabase_not_configured" satisfies RegisterApiError },
      { status: 503 }
    );
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "database_not_configured" satisfies RegisterApiError },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "invalid_request" satisfies RegisterApiError },
      { status: 400 }
    );
  }

  const parsed = registerBodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "invalid_request" satisfies RegisterApiError },
      { status: 400 }
    );
  }

  const { fullName, password, role } = parsed.data;
  const email = normalizeEmail(parsed.data.email);
  const phone = normalizePhone(parsed.data.phone);

  try {
    const [existingEmail, existingPhone] = await Promise.all([
      findProfileByEmail(email),
      findProfileByPhone(phone),
    ]);

    if (existingEmail) {
      return NextResponse.json(
        { error: "email_taken" satisfies RegisterApiError },
        { status: 409 }
      );
    }

    if (existingPhone) {
      return NextResponse.json(
        { error: "phone_taken" satisfies RegisterApiError },
        { status: 409 }
      );
    }

    const supabase = await createClient();

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          phone,
          full_name: fullName,
          role,
        },
      },
    });

    if (error || !data.user) {
      const message = error?.message?.toLowerCase() ?? "";
      if (message.includes("already registered")) {
        return NextResponse.json(
          { error: "email_taken" satisfies RegisterApiError },
          { status: 409 }
        );
      }
      return NextResponse.json(
        { error: "server_error" satisfies RegisterApiError },
        { status: 500 }
      );
    }

    // Email confirmation disabled — confirm immediately so login works right away.
    await confirmAuthUserEmail(data.user.id);

    if (!data.session) {
      await supabase.auth.signInWithPassword({ email, password });
    }

    await upsertProfile({
      id: data.user.id,
      email,
      phone,
      fullName,
      role: role as UserRole,
    });

    return NextResponse.json({
      ok: true,
      needsEmailConfirmation: false,
      userId: data.user.id,
    });
  } catch {
    return NextResponse.json(
      { error: "server_error" satisfies RegisterApiError },
      { status: 500 }
    );
  }
}
