import { createHash } from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { hashPassword } from "@/lib/auth/password";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

const resetBodySchema = z.object({
  token: z.string().min(20),
  password: z.string().min(6),
});

export type ResetPasswordApiError =
  | "invalid_request"
  | "invalid_token"
  | "database_not_configured"
  | "server_error";

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function POST(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "database_not_configured" satisfies ResetPasswordApiError },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "invalid_request" satisfies ResetPasswordApiError },
      { status: 400 }
    );
  }

  const parsed = resetBodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "invalid_request" satisfies ResetPasswordApiError },
      { status: 400 }
    );
  }

  try {
    const tokenHash = hashToken(parsed.data.token);
    const profile = await prisma.profile.findFirst({
      where: {
        passwordResetToken: tokenHash,
        passwordResetExpires: { gt: new Date() },
        deletedAt: null,
      },
      select: { id: true },
    });

    if (!profile) {
      return NextResponse.json(
        { error: "invalid_token" satisfies ResetPasswordApiError },
        { status: 400 }
      );
    }

    await prisma.profile.update({
      where: { id: profile.id },
      data: {
        passwordHash: hashPassword(parsed.data.password),
        passwordResetToken: null,
        passwordResetExpires: null,
      },
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "server_error" satisfies ResetPasswordApiError },
      { status: 500 }
    );
  }
}
