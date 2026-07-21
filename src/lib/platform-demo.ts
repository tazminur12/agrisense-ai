/**
 * Demo / preview bypass for admin & officer panels when Supabase auth
 * is not wired up yet (common on Netlify previews).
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

/** Enables both /admin and /officer without real Supabase roles. */
export function isPlatformDemoMode(): boolean {
  return process.env.NEXT_PUBLIC_DEMO_MODE === "true";
}
