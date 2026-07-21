import { NextResponse } from "next/server";
import { z } from "zod";
import {
  adminServerError,
  requireSuperAdmin,
  type AdminApiError,
} from "@/lib/admin/require-admin";
import {
  PERMISSION_GROUPS,
  PERMISSION_META,
} from "@/lib/admin/role-permissions";
import {
  ROLE_SLUG_REGEX,
  createAdminRole,
  listAdminRoles,
} from "@/lib/db/admin-roles";

const createSchema = z.object({
  role: z
    .string()
    .trim()
    .toLowerCase()
    .regex(ROLE_SLUG_REGEX),
  labelBn: z.string().trim().min(2).max(80),
  labelEn: z.string().trim().min(2).max(80),
  descriptionBn: z.string().trim().min(4).max(400),
  descriptionEn: z.string().trim().min(4).max(400),
  isActive: z.boolean().optional(),
  copyFrom: z.string().trim().min(1).optional(),
});

export async function GET() {
  const auth = await requireSuperAdmin();
  if ("error" in auth) return auth.error;

  try {
    const result = await listAdminRoles();
    return NextResponse.json({
      ...result,
      catalog: {
        permissions: PERMISSION_META,
        groups: PERMISSION_GROUPS,
      },
    });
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
      { error: "invalid_request" satisfies AdminApiError },
      { status: 400 }
    );
  }

  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "invalid_request" satisfies AdminApiError },
      { status: 400 }
    );
  }

  try {
    const role = await createAdminRole(parsed.data);
    return NextResponse.json({ role }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "server_error";
    if (message === "role_taken") {
      return NextResponse.json({ error: "role_taken" }, { status: 409 });
    }
    if (message === "role_reserved") {
      return NextResponse.json({ error: "role_reserved" }, { status: 400 });
    }
    if (message === "invalid_role_slug") {
      return NextResponse.json({ error: "invalid_role_slug" }, { status: 400 });
    }
    return adminServerError();
  }
}
