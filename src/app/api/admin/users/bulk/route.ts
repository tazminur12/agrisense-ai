import { NextResponse } from "next/server";
import { z } from "zod";
import {
  adminServerError,
  requireSuperAdmin,
  type AdminApiError,
} from "@/lib/admin/require-admin";
import { bulkUpdateAdminUserStatus } from "@/lib/db/admin-users";

const bulkSchema = z.object({
  action: z.enum(["suspend", "reactivate"]),
  ids: z.array(z.string().uuid()).min(1).max(100),
});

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

  const parsed = bulkSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "invalid_request" satisfies AdminApiError },
      { status: 400 }
    );
  }

  const ids = parsed.data.ids.filter(
    (id) => auth.bypass || id !== auth.adminId
  );

  try {
    const status =
      parsed.data.action === "suspend" ? "suspended" : "active";
    const updated = await bulkUpdateAdminUserStatus(ids, status);
    return NextResponse.json({ ok: true, updated });
  } catch {
    return adminServerError();
  }
}
