import { NextResponse } from "next/server";
import {
  uploadImageToCloudinary,
  isCloudinaryConfigured,
} from "@/lib/cloudinary";
import { requireAuthUserId } from "@/lib/auth/require-user";
import { isDatabaseConfigured } from "@/lib/prisma";
import { isSupabaseConfigured } from "@/lib/platform-demo";

export async function POST(request: Request) {
  if (!isSupabaseConfigured() || !isDatabaseConfigured()) {
    return NextResponse.json({ error: "server_not_configured" }, { status: 503 });
  }

  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      { error: "cloudinary_not_configured" },
      { status: 503 }
    );
  }

  const userId = await requireAuthUserId();
  if (!userId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "invalid_file" }, { status: 400 });
    }

    const url = await uploadImageToCloudinary(file, "agrisense/marketplace");
    return NextResponse.json({ url });
  } catch (error) {
    if (error instanceof Error) {
      if (
        error.message === "invalid_file_type" ||
        error.message === "file_too_large"
      ) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
    }
    return NextResponse.json({ error: "upload_failed" }, { status: 500 });
  }
}
