const MAX_AVATAR_BYTES = 5 * 1024 * 1024;

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME?.trim() &&
      process.env.CLOUDINARY_PRESET?.trim()
  );
}

export async function uploadImageToCloudinary(
  file: File,
  folder = "agrisense/uploads"
): Promise<string> {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const preset = process.env.CLOUDINARY_PRESET?.trim();

  if (!cloudName || !preset) {
    throw new Error("cloudinary_not_configured");
  }

  if (!file.type.startsWith("image/")) {
    throw new Error("invalid_file_type");
  }

  if (file.size > MAX_AVATAR_BYTES) {
    throw new Error("file_too_large");
  }

  const body = new FormData();
  body.append("file", file);
  body.append("upload_preset", preset);
  body.append("folder", folder);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    { method: "POST", body }
  );

  if (!response.ok) {
    throw new Error("upload_failed");
  }

  const data = (await response.json()) as { secure_url?: string };
  if (!data.secure_url) {
    throw new Error("upload_failed");
  }

  return data.secure_url;
}
