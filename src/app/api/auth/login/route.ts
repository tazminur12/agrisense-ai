import { NextResponse } from "next/server";
import { z } from "zod";
import {
  resolveLoginDestination,
  type LoginResolution,
  type UserLoginProfile,
} from "@/lib/auth/login";
import { resolveEmailFromIdentifier } from "@/lib/auth/identifiers";
import { confirmAuthUserEmailByAddress } from "@/lib/auth/confirm-email";
import { verifyPassword } from "@/lib/auth/password";
import { applySessionCookie } from "@/lib/auth/session";
import { findLoginProfileById } from "@/lib/db/profile";
import { touchLastActiveAt } from "@/lib/db/admin-users";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";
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

function mapProfile(profile: UserLoginProfile): LoginResolution {
  return resolveLoginDestination(profile);
}

async function loginWithPrisma(
  identifier: string,
  password: string
): Promise<NextResponse> {
  const email = await resolveEmailFromIdentifier(identifier);
  const normalized = identifier.trim().toLowerCase();

  const profile = await prisma.profile.findFirst({
    where: {
      deletedAt: null,
      OR: [
        ...(email ? [{ email }] : []),
        { email: normalized },
        { phone: identifier.trim() },
      ],
    },
    select: {
      id: true,
      email: true,
      passwordHash: true,
      role: true,
      status: true,
      verificationStatus: true,
    },
  });

  if (!profile?.passwordHash) {
    return NextResponse.json(
      { error: "invalid_credentials" satisfies LoginApiError },
      { status: 401 }
    );
  }

  if (!verifyPassword(password, profile.passwordHash)) {
    return NextResponse.json(
      { error: "invalid_credentials" satisfies LoginApiError },
      { status: 401 }
    );
  }

  await touchLastActiveAt(profile.id);

  const outcome = mapProfile({
    role: profile.role as PlatformRole,
    status: profile.status as UserLoginProfile["status"],
    verification_status:
      (profile.verificationStatus as UserLoginProfile["verification_status"]) ??
      undefined,
  });

  const response = NextResponse.json({ outcome });
  return applySessionCookie(response, profile.id);
}

async function loginWithSupabase(
  identifier: string,
  password: string
): Promise<NextResponse> {
  const email = await resolveEmailFromIdentifier(identifier);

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

  if (authError && /email not confirmed|confirm/i.test(authError.message)) {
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

  return NextResponse.json({ outcome: mapProfile(profile) });
}

export async function POST(request: Request) {
  if (!isDatabaseConfigured() && !isSupabaseConfigured()) {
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
    if (isSupabaseConfigured()) {
      return await loginWithSupabase(identifier, password);
    }

    return await loginWithPrisma(identifier, password);
  } catch {
    return NextResponse.json(
      { error: "server_error" satisfies LoginApiError },
      { status: 500 }
    );
  }
}
