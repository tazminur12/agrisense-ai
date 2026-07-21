import { NextResponse } from "next/server";
import { z } from "zod";
import { createAuthUserForAdmin } from "@/lib/admin/create-auth-user";
import {
  adminServerError,
  requireSuperAdmin,
  type AdminApiError,
} from "@/lib/admin/require-admin";
import {
  normalizeEmail,
  normalizePhone,
  PHONE_REGEX,
} from "@/lib/auth/identifiers";
import {
  createAdminManagedUser,
  listAdminUsers,
} from "@/lib/db/admin-users";
import { findActiveRoleSlug } from "@/lib/db/admin-roles";
import { findProfileByEmail, findProfileByPhone } from "@/lib/db/profile";

const querySchema = z.object({
  q: z.string().optional(),
  role: z.string().optional(),
  plan: z.string().optional(),
  status: z.string().optional(),
  tab: z.enum(["all", "active", "suspended", "paid"]).optional(),
  page: z.coerce.number().int().min(1).optional(),
  pageSize: z.coerce.number().int().min(1).max(50).optional(),
});

const createSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email(),
  phone: z.string().regex(PHONE_REGEX),
  password: z.string().min(6).max(72),
  role: z.string().trim().min(2).max(32),
  plan: z.enum(["free", "pro", "enterprise"]).default("free"),
  location: z.string().trim().max(120).optional(),
  status: z.enum(["active", "suspended"]).default("active"),
});

export type AdminCreateUserError =
  | AdminApiError
  | "email_taken"
  | "phone_taken"
  | "invalid_role";

export async function GET(request: Request) {
  const auth = await requireSuperAdmin();
  if ("error" in auth) return auth.error;

  const url = new URL(request.url);
  const parsed = querySchema.safeParse({
    q: url.searchParams.get("q") ?? undefined,
    role: url.searchParams.get("role") ?? undefined,
    plan: url.searchParams.get("plan") ?? undefined,
    status: url.searchParams.get("status") ?? undefined,
    tab: url.searchParams.get("tab") ?? undefined,
    page: url.searchParams.get("page") ?? undefined,
    pageSize: url.searchParams.get("pageSize") ?? undefined,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "invalid_request" satisfies AdminApiError },
      { status: 400 }
    );
  }

  try {
    const result = await listAdminUsers(parsed.data);
    return NextResponse.json(result);
  } catch {
    return adminServerError();
  }
}

export async function POST(request: Request) {
  const auth = await requireSuperAdmin();
  if ("error" in auth) return auth.error;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "invalid_request" satisfies AdminCreateUserError },
      { status: 400 }
    );
  }

  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "invalid_request" satisfies AdminCreateUserError },
      { status: 400 }
    );
  }

  const email = normalizeEmail(parsed.data.email);
  const phone = normalizePhone(parsed.data.phone);
  const { fullName, password, plan, location, status } = parsed.data;
  const role = parsed.data.role.trim().toLowerCase();

  try {
    if (role === "super_admin") {
      return NextResponse.json(
        { error: "invalid_role" satisfies AdminCreateUserError },
        { status: 400 }
      );
    }

    const activeRole = await findActiveRoleSlug(role);
    if (!activeRole) {
      return NextResponse.json(
        { error: "invalid_role" satisfies AdminCreateUserError },
        { status: 400 }
      );
    }

    const [existingEmail, existingPhone] = await Promise.all([
      findProfileByEmail(email),
      findProfileByPhone(phone),
    ]);

    if (existingEmail) {
      return NextResponse.json(
        { error: "email_taken" satisfies AdminCreateUserError },
        { status: 409 }
      );
    }

    if (existingPhone) {
      return NextResponse.json(
        { error: "phone_taken" satisfies AdminCreateUserError },
        { status: 409 }
      );
    }

    const authResult = await createAuthUserForAdmin({
      email,
      password,
      fullName,
      phone,
      role: activeRole,
    });

    if ("error" in authResult) {
      return NextResponse.json(
        { error: authResult.error satisfies AdminCreateUserError },
        { status: authResult.error === "email_taken" ? 409 : 500 }
      );
    }

    const user = await createAdminManagedUser({
      id: authResult.userId,
      email,
      phone,
      fullName,
      role: activeRole,
      plan,
      location,
      status,
    });

    return NextResponse.json({ user }, { status: 201 });
  } catch {
    return adminServerError();
  }
}
