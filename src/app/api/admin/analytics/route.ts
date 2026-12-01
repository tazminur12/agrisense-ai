import { NextResponse } from "next/server";
import {
  adminServerError,
  requireSuperAdmin,
} from "@/lib/admin/require-admin";
import { getAdminOverviewAnalytics } from "@/lib/db/admin-analytics";

export async function GET() {
  const auth = await requireSuperAdmin();
  if ("error" in auth) return auth.error;

  try {
    const data = await getAdminOverviewAnalytics();
    return NextResponse.json(data);
  } catch {
    return adminServerError();
  }
}
