/**
 * Application environment — keeps demo / staging / production behavior separate.
 *
 * Resolution order:
 * 1. NEXT_PUBLIC_APP_ENV or APP_ENV (demo | development | staging | production)
 * 2. NEXT_PUBLIC_DEMO_MODE=true → demo
 * 3. NODE_ENV=production → production
 * 4. otherwise → development
 */

export type AppEnv = "demo" | "development" | "staging" | "production";

const VALID: ReadonlySet<string> = new Set([
  "demo",
  "development",
  "staging",
  "production",
]);

function readRawEnv(): string | undefined {
  const fromPublic = process.env.NEXT_PUBLIC_APP_ENV?.trim().toLowerCase();
  const fromPrivate = process.env.APP_ENV?.trim().toLowerCase();
  return fromPublic || fromPrivate || undefined;
}

export function getAppEnv(): AppEnv {
  const raw = readRawEnv();
  if (raw && VALID.has(raw)) return raw as AppEnv;

  if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") return "demo";
  if (process.env.NODE_ENV === "production") return "production";
  return "development";
}

export function isDemoEnv(): boolean {
  return getAppEnv() === "demo";
}

export function isStagingEnv(): boolean {
  return getAppEnv() === "staging";
}

export function isProductionEnv(): boolean {
  return getAppEnv() === "production";
}

/** True for local/dev/staging/demo — never production. */
export function isNonProductionEnv(): boolean {
  return getAppEnv() !== "production";
}

/** Seed scripts and destructive fixtures must never run against production. */
export function assertSeedAllowed(context = "database seed"): void {
  const env = getAppEnv();
  if (env === "production") {
    throw new Error(
      `[${context}] Refused: APP_ENV/NEXT_PUBLIC_APP_ENV is production. Use staging or demo.`
    );
  }

  if (process.env.ALLOW_DB_SEED === "false") {
    throw new Error(`[${context}] Refused: ALLOW_DB_SEED=false`);
  }

  // Staging/demo/dev: allow unless explicitly disabled above.
  // Production already blocked.
  if (
    env === "staging" &&
    process.env.ALLOW_STAGING_SEED === "false"
  ) {
    throw new Error(`[${context}] Refused: ALLOW_STAGING_SEED=false`);
  }
}

export function seedEmailDomain(): string {
  switch (getAppEnv()) {
    case "demo":
      return "demo.agrisense.ai";
    case "staging":
      return "staging.agrisense.ai";
    default:
      return "local.agrisense.ai";
  }
}
