/**
 * Role-based database seed for demo / staging / local — never production.
 *
 * Usage:
 *   APP_ENV=staging ALLOW_DB_SEED=true npx tsx prisma/seed.ts
 *   npm run db:seed:staging
 *   npm run db:seed:demo
 */

import {
  assertSeedAllowed,
  getAppEnv,
  seedEmailDomain,
} from "../src/lib/app-env";
import { upsertRoleConfigsFromSeeds } from "../src/lib/db/admin-roles";
import { isDatabaseConfigured, prisma } from "../src/lib/prisma";
import {
  defaultSeedPassword,
  upsertRoleSeedUsers,
} from "../src/lib/seed/role-users";

async function main() {
  const env = getAppEnv();
  console.log(`\n🌱 AgriSense seed starting (APP_ENV=${env})\n`);

  assertSeedAllowed("prisma seed");

  if (!isDatabaseConfigured()) {
    throw new Error("DATABASE_URL is not set — cannot seed");
  }

  const rolesWritten = await upsertRoleConfigsFromSeeds();
  console.log(`✓ role_configs upserted: ${rolesWritten}`);

  const password = defaultSeedPassword();
  const users = await upsertRoleSeedUsers(password);

  const created = users.filter((u) => u.created).length;
  const updated = users.length - created;
  console.log(
    `✓ role users @${seedEmailDomain()}: ${created} created, ${updated} updated`
  );
  console.log("\nLogin accounts (password shared for this env):");
  console.log(`  password: ${password}`);
  for (const u of users) {
    console.log(`  • ${u.email.padEnd(36)} ${u.role}`);
  }

  console.log(
    `\nNotes:\n` +
      `  • staging/production: NEXT_PUBLIC_DEMO_MODE must stay false (role-gated panels)\n` +
      `  • demo: NEXT_PUBLIC_DEMO_MODE=true OR APP_ENV=demo enables panel bypass\n` +
      `  • production seed is hard-blocked\n`
  );
}

main()
  .catch((err) => {
    console.error("\n✗ Seed failed:", err instanceof Error ? err.message : err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
