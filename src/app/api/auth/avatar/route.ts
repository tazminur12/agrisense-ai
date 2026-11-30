import { NextResponse } from "next/server";
import { requireAuthUserId } from "@/lib/auth/require-user";
import { uploadImageToCloudinary, isCloudinaryConfigured } from "@/lib/cloudinary";
import { updateProfileById } from "@/lib/db/profile";
import { isDatabaseConfigured } from "@/lib/prisma";

export type AvatarUploadError =
  | "unauthorized"
  | "invalid_request"
  | "cloudinary_not_configured"
  | "server_error";

export async function POST(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "server_error" satisfies AvatarUploadError },
      { status: 503 }
    );
  }

  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      { error: "cloudinary_not_configured" satisfies AvatarUploadError },
      { status: 503 }
    );
  }

  try {
    const userId = await requireAuthUserId();

    if (!userId) {
      return NextResponse.json(
        { error: "unauthorized" satisfies AvatarUploadError },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "invalid_request" satisfies AvatarUploadError },
        { status: 400 }
      );
    }

    const avatarUrl = await uploadImageToCloudinary(file, "agrisense/avatars");
    const profile = await updateProfileById(userId, { avatarUrl });

    return NextResponse.json({
      avatarUrl: profile.avatarUrl,
    });
  } catch {
    return NextResponse.json(
      { error: "server_error" satisfies AvatarUploadError },
      { status: 500 }
    );
  }
}
