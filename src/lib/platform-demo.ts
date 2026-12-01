import { getAppEnv, isDemoEnv } from "@/lib/app-env";

/**
 * Demo / preview bypass for admin & officer panels when Supabase auth
 * is not wired up yet (common on Netlify previews).
 *
 * Staging and production must use real role-based accounts — never bypass.
 */
export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !key) return false;
  if (url.includes("your_supabase") || key.includes("your_supabase")) return false;
  return true;
}

/** URL is set but anon key is missing — blocks fake demo login. */
export function isSupabaseMissingAnonKey(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  return Boolean(url && !key);
}

/**
 * Enables /admin, /officer, and /org without real roles.
 * Only when APP_ENV=demo or NEXT_PUBLIC_DEMO_MODE=true.
 * Staging/production always return false.
 */
export function isPlatformDemoMode(): boolean {
  const env = getAppEnv();
  if (env === "staging" || env === "production") return false;
  if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") return true;
  return isDemoEnv();
}

function hasDatabaseUrl(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

/**
 * True when the app should use real API/DB instead of pure mock UI.
 * - Server: DATABASE_URL and/or Supabase Auth keys
 * - Client: always prefer live API (mock only if NEXT_PUBLIC_FORCE_MOCK=true)
 *
 * Prisma-only setups need only DATABASE_URL + DIRECT_URL — no anon key.
 */
export function isBackendConfigured(): boolean {
  if (process.env.NEXT_PUBLIC_FORCE_MOCK === "true") return false;

  if (typeof window === "undefined") {
    return hasDatabaseUrl() || isSupabaseConfigured();
  }

  // Client cannot read DATABASE_URL — assume live backend unless forced mock.
  return true;
}
