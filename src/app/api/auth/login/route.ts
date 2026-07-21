import { NextResponse } from "next/server";
import { z } from "zod";
import {
  resolveLoginDestination,
  type LoginResolution,
  type UserLoginProfile,
} from "@/lib/auth/login";
import {
  resolveEmailFromIdentifier,
} from "@/lib/auth/identifiers";
import { confirmAuthUserEmailByAddress } from "@/lib/auth/confirm-email";
import {
  findLoginProfileById,
} from "@/lib/db/profile";
import { touchLastActiveAt } from "@/lib/db/admin-users";
import { isDatabaseConfigured } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/platform-demo";
import type { PlatformRole } from "@/types/admin";

const loginBodySchema = z.object({
  identifier: z.string().min(1),
  password: z.string().min(6),
});

export type LoginApiError =
  | "invalid_credentials"
  | "invalid_request"
  | "supabase_not_configured"
  | "database_not_configured"
  | "server_error";

async function resolveEmail(identifier: string): Promise<string | null> {
  return resolveEmailFromIdentifier(identifier);
}

function mapProfile(profile: UserLoginProfile): LoginResolution {
  return resolveLoginDestination(profile);
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "supabase_not_configured" satisfies LoginApiError },
      { status: 503 }
    );
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "database_not_configured" satisfies LoginApiError },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "invalid_request" satisfies LoginApiError },
      { status: 400 }
    );
  }

  const parsed = loginBodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "invalid_request" satisfies LoginApiError },
      { status: 400 }
    );
  }

  const { identifier, password } = parsed.data;

  try {
    const email = await resolveEmail(identifier);

    if (!email) {
      return NextResponse.json(
        { error: "invalid_credentials" satisfies LoginApiError },
        { status: 401 }
      );
    }

    const supabase = await createClient();
    let { data: authData, error: authError } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    // Auto-confirm unconfirmed accounts so login works without email verification.
    if (
      authError &&
      /email not confirmed|confirm/i.test(authError.message)
    ) {
      await confirmAuthUserEmailByAddress(email);
      ({ data: authData, error: authError } =
        await supabase.auth.signInWithPassword({ email, password }));
    }

    if (authError || !authData.user) {
      return NextResponse.json(
        { error: "invalid_credentials" satisfies LoginApiError },
        { status: 401 }
      );
    }

    await touchLastActiveAt(authData.user.id);

    const profile =
      (await findLoginProfileById(authData.user.id)) ??
      ({
        role: "farmer" as PlatformRole,
        status: "active",
      } satisfies UserLoginProfile);

    const outcome = mapProfile(profile);

    return NextResponse.json({ outcome });
  } catch {
    return NextResponse.json(
      { error: "server_error" satisfies LoginApiError },
      { status: 500 }
    );
  }
}
