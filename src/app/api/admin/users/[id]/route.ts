import { NextResponse } from "next/server";
import { z } from "zod";
import {
  adminServerError,
  requireSuperAdmin,
  type AdminApiError,
} from "@/lib/admin/require-admin";
import {
  getActivitiesForAdminUser,
  getAdminUserById,
  getFarmsForAdminUser,
  softDeleteAdminUser,
  updateAdminUser,
} from "@/lib/db/admin-users";
import { createAdminClient } from "@/lib/supabase/admin";
import { prisma } from "@/lib/prisma";

const patchSchema = z
  .object({
    status: z.enum(["active", "suspended"]).optional(),
    plan: z.enum(["free", "pro", "enterprise"]).optional(),
    role: z
      .enum([
        "farmer",
        "farm_owner",
        "buyer",
        "expert",
        "company",
        "agriculture_officer",
      ])
      .optional(),
  })
  .refine(
    (body) =>
      body.status !== undefined ||
      body.plan !== undefined ||
      body.role !== undefined,
    { message: "empty" }
  );

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  const auth = await requireSuperAdmin();
  if ("error" in auth) return auth.error;

  const { id } = await context.params;

  try {
    const user = await getAdminUserById(id);
    if (!user) {
      return NextResponse.json(
        { error: "user_not_found" satisfies AdminApiError },
        { status: 404 }
      );
    }

    const [farms, activities] = await Promise.all([
      getFarmsForAdminUser(id),
      getActivitiesForAdminUser(id),
    ]);

    return NextResponse.json({ user, farms, activities });
  } catch {
    return adminServerError();
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  const auth = await requireSuperAdmin();
  if ("error" in auth) return auth.error;

  const { id } = await context.params;

  if (!auth.bypass && auth.adminId === id) {
    return NextResponse.json(
      { error: "cannot_modify_self" satisfies AdminApiError },
      { status: 400 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "invalid_request" satisfies AdminApiError },
      { status: 400 }
    );
  }

  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "invalid_request" satisfies AdminApiError },
      { status: 400 }
    );
  }

  try {
    const existing = await prisma.profile.findFirst({
      where: { id, deletedAt: null },
      select: { role: true },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "user_not_found" satisfies AdminApiError },
        { status: 404 }
      );
    }

    if (existing.role === "super_admin") {
      return NextResponse.json(
        { error: "cannot_modify_admin" satisfies AdminApiError },
        { status: 403 }
      );
    }

    const user = await updateAdminUser(id, parsed.data);
    if (!user) {
      return NextResponse.json(
        { error: "user_not_found" satisfies AdminApiError },
        { status: 404 }
      );
    }

    return NextResponse.json({ user });
  } catch {
    return adminServerError();
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const auth = await requireSuperAdmin();
  if ("error" in auth) return auth.error;

  const { id } = await context.params;

  if (!auth.bypass && auth.adminId === id) {
    return NextResponse.json(
      { error: "cannot_modify_self" satisfies AdminApiError },
      { status: 400 }
    );
  }

  try {
    const existing = await prisma.profile.findFirst({
      where: { id, deletedAt: null },
      select: { role: true },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "user_not_found" satisfies AdminApiError },
        { status: 404 }
      );
    }

    if (existing.role === "super_admin") {
      return NextResponse.json(
        { error: "cannot_modify_admin" satisfies AdminApiError },
        { status: 403 }
      );
    }

    const ok = await softDeleteAdminUser(id);
    if (!ok) {
      return NextResponse.json(
        { error: "user_not_found" satisfies AdminApiError },
        { status: 404 }
      );
    }

    const adminClient = createAdminClient();
    if (adminClient) {
      await adminClient.auth.admin.deleteUser(id).catch(() => undefined);
    }

    return NextResponse.json({ ok: true });
  } catch {
    return adminServerError();
  }
}
