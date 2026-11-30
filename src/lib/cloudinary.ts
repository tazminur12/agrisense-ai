import { createHash } from "crypto";

const MAX_AVATAR_BYTES = 5 * 1024 * 1024;

function cloudName(): string | undefined {
  return (
    process.env.CLOUDINARY_CLOUD_NAME?.trim() ||
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim()
  );
}

function apiKey(): string | undefined {
  return (
    process.env.CLOUDINARY_API_KEY?.trim() ||
    process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY?.trim()
  );
}

function apiSecret(): string | undefined {
  return process.env.CLOUDINARY_API_SECRET?.trim();
}

function uploadPreset(): string | undefined {
  return process.env.CLOUDINARY_PRESET?.trim();
}

/** Configured if unsigned preset OR signed API key+secret is available. */
export function isCloudinaryConfigured(): boolean {
  const name = cloudName();
  if (!name) return false;
  if (uploadPreset()) return true;
  return Boolean(apiKey() && apiSecret());
}

function buildSignedParams(folder: string): {
  timestamp: number;
  signature: string;
  apiKey: string;
} {
  const key = apiKey();
  const secret = apiSecret();
  if (!key || !secret) {
    throw new Error("cloudinary_not_configured");
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const toSign = `folder=${folder}&timestamp=${timestamp}${secret}`;
  const signature = createHash("sha1").update(toSign).digest("hex");
  return { timestamp, signature, apiKey: key };
}

export async function uploadImageToCloudinary(
  file: File,
  folder = "agrisense/uploads"
): Promise<string> {
  const name = cloudName();
  if (!name) {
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
  body.append("folder", folder);

  const preset = uploadPreset();
  if (preset) {
    body.append("upload_preset", preset);
  } else {
    const signed = buildSignedParams(folder);
    body.append("api_key", signed.apiKey);
    body.append("timestamp", String(signed.timestamp));
    body.append("signature", signed.signature);
  }

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${name}/image/upload`,
    { method: "POST", body }
  );

  if (!response.ok) {
    // If unsigned preset fails, retry once with signed credentials when available
    if (preset && apiKey() && apiSecret()) {
      const signedBody = new FormData();
      signedBody.append("file", file);
      signedBody.append("folder", folder);
      const signed = buildSignedParams(folder);
      signedBody.append("api_key", signed.apiKey);
      signedBody.append("timestamp", String(signed.timestamp));
      signedBody.append("signature", signed.signature);

      const retry = await fetch(
        `https://api.cloudinary.com/v1_1/${name}/image/upload`,
        { method: "POST", body: signedBody }
      );
      if (!retry.ok) throw new Error("upload_failed");
      const retryData = (await retry.json()) as { secure_url?: string };
      if (!retryData.secure_url) throw new Error("upload_failed");
      return retryData.secure_url;
    }
    throw new Error("upload_failed");
  }

  const data = (await response.json()) as { secure_url?: string };
  if (!data.secure_url) {
    throw new Error("upload_failed");
  }

  return data.secure_url;
}
