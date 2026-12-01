import { NextResponse } from "next/server";
import {
  buildOutbreakLiveSnapshot,
  type OutbreakWindowDays,
} from "@/lib/officer/outbreak-live";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const windowRaw = searchParams.get("window") ?? "30";
  const diseaseKey = searchParams.get("disease") ?? "all";

  const windowDays = (
    windowRaw === "7" || windowRaw === "90" ? Number(windowRaw) : 30
  ) as OutbreakWindowDays;

  const snapshot = buildOutbreakLiveSnapshot({
    windowDays,
    diseaseKey: diseaseKey === "all" ? "all" : diseaseKey,
  });

  return NextResponse.json({
    ok: true,
    live: true,
    ...snapshot,
  });
}
