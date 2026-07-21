import { NextResponse } from "next/server";
import { z } from "zod";
import {
  adminServerError,
  requireSuperAdmin,
  type AdminApiError,
} from "@/lib/admin/require-admin";
import {
  deleteAdminRole,
  getAdminRole,
  resetAdminRolePermissions,
  updateAdminRole,
} from "@/lib/db/admin-roles";
import {
  PERMISSION_KEYS,
  type PermissionMap,
} from "@/lib/admin/role-permissions";

const permissionSchema = z.record(z.string(), z.boolean());

const patchSchema = z
  .object({
    isActive: z.boolean().optional(),
    labelBn: z.string().trim().min(2).max(80).optional(),
    labelEn: z.string().trim().min(2).max(80).optional(),
    descriptionBn: z.string().trim().min(4).max(400).optional(),
    descriptionEn: z.string().trim().min(4).max(400).optional(),
    permissions: permissionSchema.optional(),
    reset: z.literal(true).optional(),
  })
  .refine(
    (body) =>
      body.reset === true ||
      body.isActive !== undefined ||
      body.labelBn !== undefined ||
      body.labelEn !== undefined ||
      body.descriptionBn !== undefined ||
      body.descriptionEn !== undefined ||
      body.permissions !== undefined,
    { message: "empty" }
  );

type RouteContext = { params: Promise<{ role: string }> };

export async function GET(_request: Request, context: RouteContext) {
  const auth = await requireSuperAdmin();
  if ("error" in auth) return auth.error;

  const { role } = await context.params;

  try {
    const data = await getAdminRole(role);
    if (!data) {
      return NextResponse.json({ error: "role_not_found" }, { status: 404 });
    }
    return NextResponse.json({ role: data });
  } catch {
    return adminServerError();
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  const auth = await requireSuperAdmin();
  if ("error" in auth) return auth.error;

  const { role } = await context.params;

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
    if (parsed.data.reset) {
      const reset = await resetAdminRolePermissions(role);
      if (!reset) {
        return NextResponse.json({ error: "role_not_found" }, { status: 404 });
      }
      return NextResponse.json({ role: reset });
    }

    let permissions: PermissionMap | undefined;
    if (parsed.data.permissions) {
      permissions = Object.fromEntries(
        PERMISSION_KEYS.map((key) => [
          key,
          Boolean(parsed.data.permissions?.[key]),
        ])
      ) as PermissionMap;
    }

    const updated = await updateAdminRole(role, {
      isActive: parsed.data.isActive,
      labelBn: parsed.data.labelBn,
      labelEn: parsed.data.labelEn,
      descriptionBn: parsed.data.descriptionBn,
      descriptionEn: parsed.data.descriptionEn,
      permissions,
    });

    if (!updated) {
      return NextResponse.json({ error: "role_not_found" }, { status: 404 });
    }

    return NextResponse.json({ role: updated });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "cannot_deactivate_super_admin"
    ) {
      return NextResponse.json(
        { error: "cannot_deactivate_super_admin" },
        { status: 400 }
      );
    }
    return adminServerError();
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const auth = await requireSuperAdmin();
  if ("error" in auth) return auth.error;

  const { role } = await context.params;

  try {
    await deleteAdminRole(role);
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "server_error";
    if (message === "cannot_delete_system_role") {
      return NextResponse.json(
        { error: "cannot_delete_system_role" },
        { status: 400 }
      );
    }
    if (message === "role_in_use") {
      return NextResponse.json({ error: "role_in_use" }, { status: 409 });
    }
    if (message === "role_not_found") {
      return NextResponse.json({ error: "role_not_found" }, { status: 404 });
    }
    return adminServerError();
  }
}
