import { NextResponse } from "next/server";
import { requireAuthUserId } from "@/lib/auth/require-user";
import { isDatabaseConfigured } from "@/lib/prisma";
import { isSupabaseConfigured } from "@/lib/platform-demo";

export function farmsConfigError() {
  if (!isSupabaseConfigured() || !isDatabaseConfigured()) {
    return NextResponse.json({ error: "server_not_configured" }, { status: 503 });
  }
  return null;
}

export async function requireFarmAuthUser() {
  const configError = farmsConfigError();
  if (configError) {
    return { error: configError } as const;
  }

  const userId = await requireAuthUserId();
  if (!userId) {
    return {
      error: NextResponse.json({ error: "unauthorized" }, { status: 401 }),
    } as const;
  }

  return { userId } as const;
}

export function farmNotFoundResponse() {
  return NextResponse.json({ error: "farm_not_found" }, { status: 404 });
}

export function farmServerError() {
  return NextResponse.json({ error: "server_error" }, { status: 500 });
}
