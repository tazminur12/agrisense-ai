import { NextResponse } from "next/server";
import { uploadImageToCloudinary, isCloudinaryConfigured } from "@/lib/cloudinary";
import { requireFarmAuthUser } from "@/lib/farms/api-utils";
import { findFarmByIdForOwner } from "@/lib/db/farms";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireFarmAuthUser();
  if ("error" in auth) return auth.error;

  if (!isCloudinaryConfigured()) {
    return NextResponse.json({ error: "cloudinary_not_configured" }, { status: 503 });
  }

  const { id } = await context.params;

  const farm = await findFarmByIdForOwner(id, auth.userId);
  if (!farm) {
    return NextResponse.json({ error: "farm_not_found" }, { status: 404 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "invalid_request" }, { status: 400 });
    }

    const imageUrl = await uploadImageToCloudinary(file, "agrisense/journal");
    return NextResponse.json({ imageUrl });
  } catch {
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
