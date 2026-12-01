import { NextResponse } from "next/server";
import { z } from "zod";
import {
  adminServerError,
  requireSuperAdmin,
  type AdminApiError,
} from "@/lib/admin/require-admin";
import { getAdminBillingAnalytics } from "@/lib/db/admin-analytics";

const querySchema = z.object({
  days: z.coerce.number().int().min(7).max(90).optional(),
});

export async function GET(request: Request) {
  const auth = await requireSuperAdmin();
  if ("error" in auth) return auth.error;

  const url = new URL(request.url);
  const parsed = querySchema.safeParse({
    days: url.searchParams.get("days") ?? undefined,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "invalid_request" satisfies AdminApiError },
      { status: 400 }
    );
  }

  try {
    const data = await getAdminBillingAnalytics(parsed.data.days ?? 30);
    return NextResponse.json(data);
  } catch {
    return adminServerError();
  }
}
