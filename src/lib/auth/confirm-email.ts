import { prisma } from "@/lib/prisma";

/** Marks a Supabase auth user as email-confirmed so they can sign in immediately. */
export async function confirmAuthUserEmail(userId: string): Promise<void> {
  await prisma.$executeRawUnsafe(
    `UPDATE auth.users
     SET email_confirmed_at = COALESCE(email_confirmed_at, NOW()),
         updated_at = NOW()
     WHERE id = $1::uuid`,
    userId
  );
}

export async function confirmAuthUserEmailByAddress(
  email: string
): Promise<void> {
  await prisma.$executeRawUnsafe(
    `UPDATE auth.users
     SET email_confirmed_at = COALESCE(email_confirmed_at, NOW()),
         updated_at = NOW()
     WHERE lower(email) = lower($1)
       AND email_confirmed_at IS NULL`,
    email
  );
}
