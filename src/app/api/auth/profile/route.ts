import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthUserId } from "@/lib/auth/require-user";
import {
  findAdminProfileById,
  findProfileByPhone,
  updateProfileById,
  upsertProfile,
} from "@/lib/db/profile";
import { isDatabaseConfigured } from "@/lib/prisma";
import { isSupabaseConfigured } from "@/lib/platform-demo";
import { createClient } from "@/lib/supabase/server";
import { PHONE_REGEX } from "@/lib/auth/identifiers";
import type { PlatformRole } from "@/types/admin";
import type { UserRole } from "@/types";
import { userRoles } from "@/lib/auth-schemas";

function serializeProfile(
  profile: NonNullable<Awaited<ReturnType<typeof findAdminProfileById>>>
) {
  return {
    id: profile.id,
    role: profile.role as PlatformRole,
    fullName: profile.fullName ?? "",
    email: profile.email ?? "",
    phone: profile.phone,
    avatarUrl: profile.avatarUrl,
    location: profile.location,
    bio: profile.bio,
    status: profile.status,
    verificationStatus: profile.verificationStatus,
    createdAt: profile.createdAt.toISOString(),
  };
}

function toUserRole(value: unknown): UserRole {
  if (typeof value === "string" && userRoles.includes(value as UserRole)) {
    return value as UserRole;
  }
  return "farmer";
}

export async function GET() {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { profile: null, error: "database_not_configured" },
      { status: 503 }
    );
  }

  try {
    let userId = await requireAuthUserId();

    // Supabase path may need to bootstrap profile from auth metadata
    if (!userId && isSupabaseConfigured()) {
      return NextResponse.json(
        { profile: null, error: "unauthorized" },
        { status: 401 }
      );
    }

    if (!userId) {
      return NextResponse.json(
        { profile: null, error: "unauthorized" },
        { status: 401 }
      );
    }

    let profile = await findAdminProfileById(userId);

    if (!profile && isSupabaseConfigured()) {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const metadata = user.user_metadata ?? {};
        await upsertProfile({
          id: user.id,
          email: user.email ?? "",
          phone:
            typeof metadata.phone === "string" && metadata.phone.trim()
              ? metadata.phone.trim()
              : undefined,
          fullName:
            typeof metadata.full_name === "string"
              ? metadata.full_name
              : user.email?.split("@")[0] ?? "User",
          role: toUserRole(metadata.role),
        });
        profile = await findAdminProfileById(user.id);
        userId = user.id;
      }
    }

    if (!profile) {
      return NextResponse.json(
        { profile: null, error: "not_found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ profile: serializeProfile(profile) });
  } catch {
    return NextResponse.json(
      { profile: null, error: "server_error" },
      { status: 500 }
    );
  }
}

const patchBodySchema = z
  .object({
    fullName: z.string().min(2).optional(),
    phone: z.string().regex(PHONE_REGEX).optional(),
    location: z.string().max(200).nullable().optional(),
    bio: z.string().max(1000).nullable().optional(),
    avatarUrl: z.string().url().nullable().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "empty_update",
  });

export type ProfilePatchError =
  | "invalid_request"
  | "unauthorized"
  | "phone_taken"
  | "server_error";

export async function PATCH(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "server_error" satisfies ProfilePatchError },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "invalid_request" satisfies ProfilePatchError },
      { status: 400 }
    );
  }

  const parsed = patchBodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "invalid_request" satisfies ProfilePatchError },
      { status: 400 }
    );
  }

  try {
    const userId = await requireAuthUserId();

    if (!userId) {
      return NextResponse.json(
        { error: "unauthorized" satisfies ProfilePatchError },
        { status: 401 }
      );
    }

    if (parsed.data.phone) {
      const existing = await findAdminProfileById(userId);
      if (existing?.phone !== parsed.data.phone) {
        const taken = await findProfileByPhone(parsed.data.phone);
        if (taken && taken.id !== userId) {
          return NextResponse.json(
            { error: "phone_taken" satisfies ProfilePatchError },
            { status: 409 }
          );
        }
      }
    }

    const profile = await updateProfileById(userId, parsed.data);
    return NextResponse.json({ profile: serializeProfile(profile) });
  } catch {
    return NextResponse.json(
      { error: "server_error" satisfies ProfilePatchError },
      { status: 500 }
    );
  }
}
