import { findProfileEmailByPhone } from "@/lib/db/profile";
import { isDatabaseConfigured } from "@/lib/prisma";

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_REGEX = /^01[3-9]\d{8}$/;

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

export function normalizePhone(value: string): string {
  return value.trim();
}

export async function resolveEmailFromIdentifier(
  identifier: string
): Promise<string | null> {
  const trimmed = identifier.trim();

  if (EMAIL_REGEX.test(trimmed)) {
    return normalizeEmail(trimmed);
  }

  if (!PHONE_REGEX.test(trimmed)) {
    return null;
  }

  if (!isDatabaseConfigured()) {
    return null;
  }

  try {
    return await findProfileEmailByPhone(trimmed);
  } catch {
    return null;
  }
}
