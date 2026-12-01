export type ImageKind = "hero" | "product" | "avatar" | "farm" | "thumb" | "generic";

export type OptimizeImageOptions = {
  width?: number;
  height?: number;
  quality?: number;
  kind?: ImageKind;
  /** Prefer Cloudinary fetch CDN when cloud name is available */
  preferCdn?: boolean;
};

const LOCAL_FALLBACKS: Record<ImageKind, string> = {
  hero: "/images/placeholders/field.svg",
  product: "/images/placeholders/product.svg",
  avatar: "/images/placeholders/avatar.svg",
  farm: "/images/placeholders/farm.svg",
  thumb: "/images/placeholders/product.svg",
  generic: "/images/placeholders/field.svg",
};

/** Known-broken / frequently 404 Unsplash photo ids → stable replacements */
const UNSPLASH_REPLACEMENTS: Record<string, string> = {
  // Some marketplace/demo photos occasionally 404; map to stable agri shots
  "1539303778558-4d321efd022c": "1586201375761-83865001e31c",
  "1605027990121-cdf9d25837f0": "1518977954372-9a79b301e963",
  "1563636619-e9143da7973b": "1563636619-e9143da7973b",
  "1594282290618-4fd182d240d3": "1622206151226-18ca2c9ab4a1",
  "1524661135-423995f22d0b": "1504608524841-42fe6f032b4b",
  "1574943320219-553eb213f72d": "1574943320210-14b4366647e6",
  "1641260783083-a0af6cf964ca": "1507003211169-0a1dd7228f2d",
  "1530836369250-59c0913269ba": "1530836369250-59b0921a8222",
  "1518977676601-b53f82aba655": "1518977954372-9a79b301e963",
};

const DEFAULT_WIDTH: Record<ImageKind, number> = {
  hero: 1920,
  product: 800,
  avatar: 256,
  farm: 800,
  thumb: 240,
  generic: 1200,
};

function cloudName(): string | undefined {
  if (typeof process === "undefined") return undefined;
  return (
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim() ||
    process.env.CLOUDINARY_CLOUD_NAME?.trim()
  );
}

function isLocalAsset(src: string) {
  return src.startsWith("/") || src.startsWith("data:") || src.startsWith("blob:");
}

function extractUnsplashId(url: string): string | null {
  try {
    const u = new URL(url);
    if (!u.hostname.includes("unsplash.com")) return null;
    const match = u.pathname.match(/photo-([a-zA-Z0-9-]+)/);
    return match?.[1] ?? null;
  } catch {
    return null;
  }
}

function rewriteBrokenUnsplash(url: string): string {
  const id = extractUnsplashId(url);
  if (!id) return url;
  // photo-1625246333195-78d9c38ad449 → id is 1625246333195-78d9c38ad449
  const replacement = UNSPLASH_REPLACEMENTS[id];
  if (!replacement || replacement === id) return url;
  return url.replace(`photo-${id}`, `photo-${replacement}`);
}

function optimizeUnsplashUrl(
  raw: string,
  width: number,
  height: number | undefined,
  quality: number
): string {
  try {
    const url = new URL(rewriteBrokenUnsplash(raw));
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    url.searchParams.set("w", String(width));
    if (height) url.searchParams.set("h", String(height));
    url.searchParams.set("q", String(quality));
    // Drop redundant old params that conflict
    url.searchParams.delete("fm");
    return url.toString();
  } catch {
    return raw;
  }
}

function optimizeCloudinaryUploadUrl(
  raw: string,
  width: number,
  height: number | undefined,
  quality: number
): string {
  // Insert f_auto,q_auto,w_ into /upload/ path
  const marker = "/upload/";
  const idx = raw.indexOf(marker);
  if (idx === -1) return raw;
  const before = raw.slice(0, idx + marker.length);
  const after = raw.slice(idx + marker.length);
  // Avoid double-transforming
  if (/^f_auto|q_auto|w_\d+/.test(after)) return raw;
  const transforms = [
    "f_auto",
    `q_${Math.min(Math.max(quality, 40), 90)}`,
    `w_${width}`,
    height ? `h_${height}` : null,
    height ? "c_fill" : "c_limit",
  ]
    .filter(Boolean)
    .join(",");
  return `${before}${transforms}/${after.replace(/^\//, "")}`;
}

function cloudinaryFetchEnabled(): boolean {
  // Fetch delivery is optional — many Cloudinary accounts restrict `image/fetch` (401).
  // Opt in explicitly: NEXT_PUBLIC_CLOUDINARY_FETCH=true
  if (typeof process === "undefined") return false;
  return (
    process.env.NEXT_PUBLIC_CLOUDINARY_FETCH === "true" ||
    process.env.CLOUDINARY_FETCH === "true"
  );
}

function viaCloudinaryFetch(
  raw: string,
  width: number,
  height: number | undefined,
  quality: number
): string | null {
  const name = cloudName();
  if (!name || !cloudinaryFetchEnabled()) return null;
  // Don't wrap Cloudinary or local
  if (raw.includes("res.cloudinary.com")) return null;
  const transforms = [
    "f_auto",
    `q_${Math.min(Math.max(quality, 40), 90)}`,
    `w_${width}`,
    height ? `h_${height}` : null,
    height ? "c_fill,g_auto" : "c_limit",
  ]
    .filter(Boolean)
    .join(",");
  return `https://res.cloudinary.com/${name}/image/fetch/${transforms}/${encodeURIComponent(raw)}`;
}

/**
 * Optimize remote image URLs for delivery.
 * - Unsplash: rewrite broken ids + auto=format params
 * - Cloudinary uploads: inject f_auto/q_auto/w_
 * - Other remotes: optional Cloudinary fetch CDN
 */
export function optimizeImageUrl(
  src: string | null | undefined,
  options: OptimizeImageOptions = {}
): string {
  if (!src || !src.trim()) {
    return localImageFallback(options.kind ?? "generic");
  }

  const trimmed = src.trim();
  if (isLocalAsset(trimmed)) return trimmed;

  const kind = options.kind ?? "generic";
  const width = options.width ?? DEFAULT_WIDTH[kind];
  const height = options.height;
  const quality = options.quality ?? 80;
  const preferCdn = options.preferCdn !== false;

  let url = trimmed;

  if (url.includes("images.unsplash.com")) {
    url = optimizeUnsplashUrl(url, width, height, quality);
  } else if (url.includes("res.cloudinary.com") && url.includes("/upload/")) {
    return optimizeCloudinaryUploadUrl(url, width, height, quality);
  }

  if (preferCdn && !url.includes("res.cloudinary.com")) {
    const fetched = viaCloudinaryFetch(url, width, height, quality);
    if (fetched) return fetched;
  }

  return url;
}

export function localImageFallback(kind: ImageKind = "generic"): string {
  return LOCAL_FALLBACKS[kind];
}

/** Ordered candidates: optimized CDN → optimized direct → local placeholder */
export function imageFallbackChain(
  src: string | null | undefined,
  options: OptimizeImageOptions = {}
): string[] {
  const kind = options.kind ?? "generic";
  const local = localImageFallback(kind);
  if (!src?.trim() || isLocalAsset(src)) {
    return src?.trim() ? [src.trim(), local] : [local];
  }

  const withCdn = optimizeImageUrl(src, { ...options, preferCdn: true });
  const direct = optimizeImageUrl(src, { ...options, preferCdn: false });
  const chain = [withCdn, direct, local];
  return Array.from(new Set(chain.filter(Boolean)));
}

/** Local hero photo (avoids remote CDN / fetch failures on landing). */
export const HERO_FIELD_LOCAL = "/images/hero-field.jpg";
export const HERO_FIELD_REMOTE =
  "https://images.unsplash.com/photo-1625246333195-78d9c38ad449";

/** Stable defaults used by mock/demo data — always optimized */
export const MEDIA = {
  /** Prefer local asset so landing never collapses to SVG placeholder. */
  heroField: (_w = 1920) => HERO_FIELD_LOCAL,
  /** Landing hero — sunrise over open fields (full-bleed). */
  heroLanding: (w = 1920) =>
    optimizeImageUrl(
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
      { width: w, kind: "hero", quality: 88, preferCdn: false }
    ),
  marketProduce: (w = 800) =>
    optimizeImageUrl(
      "https://images.unsplash.com/photo-1542838132-92c53300491e",
      { width: w, kind: "product" }
    ),
  rice: (w = 600) =>
    optimizeImageUrl(
      "https://images.unsplash.com/photo-1586201375761-83865001e31c",
      { width: w, kind: "product" }
    ),
  tomato: (w = 600) =>
    optimizeImageUrl(
      "https://images.unsplash.com/photo-1592841200221-a6898f307baa",
      { width: w, kind: "product" }
    ),
  farmThumb: (w = 400) =>
    optimizeImageUrl(
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
      { width: w, height: Math.round(w * 0.6), kind: "farm" }
    ),
} as const;
