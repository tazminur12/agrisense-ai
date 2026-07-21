import { prisma } from "@/lib/prisma";
import type { UserLoginProfile } from "@/lib/auth/login";
import type { PlatformRole } from "@/types/admin";
import type { UserRole } from "@/types";

export async function findProfileEmailByPhone(
  phone: string
): Promise<string | null> {
  const profile = await prisma.profile.findUnique({
    where: { phone },
    select: { email: true },
  });

  if (!profile?.email) {
    return null;
  }

  return profile.email.trim().toLowerCase();
}

export async function findProfileByEmail(email: string) {
  return prisma.profile.findFirst({
    where: { email: email.trim().toLowerCase() },
    select: { id: true },
  });
}

export async function findProfileByPhone(phone: string) {
  return prisma.profile.findUnique({
    where: { phone },
    select: { id: true },
  });
}

export async function findLoginProfileById(
  userId: string
): Promise<UserLoginProfile | null> {
  const profile = await prisma.profile.findUnique({
    where: { id: userId },
    select: {
      role: true,
      status: true,
      verificationStatus: true,
      deletedAt: true,
    },
  });

  if (!profile || profile.deletedAt) {
    return null;
  }

  return {
    role: profile.role as PlatformRole,
    status: profile.status as UserLoginProfile["status"],
    verification_status:
      (profile.verificationStatus as UserLoginProfile["verification_status"]) ??
      undefined,
  };
}

export async function findAdminProfileById(userId: string) {
  return prisma.profile.findUnique({
    where: { id: userId },
    select: {
      id: true,
      role: true,
      fullName: true,
      email: true,
      phone: true,
      avatarUrl: true,
      location: true,
      bio: true,
      status: true,
      plan: true,
      verificationStatus: true,
      lastActiveAt: true,
      deletedAt: true,
      createdAt: true,
    },
  });
}

export interface UpsertProfileInput {
  id: string;
  email: string;
  phone?: string;
  fullName: string;
  role: UserRole;
}

export async function upsertProfile(input: UpsertProfileInput) {
  const phone = input.phone?.trim() || undefined;

  return prisma.profile.upsert({
    where: { id: input.id },
    create: {
      id: input.id,
      email: input.email.trim().toLowerCase(),
      ...(phone ? { phone } : {}),
      fullName: input.fullName,
      role: input.role,
      status: "active",
    },
    update: {
      email: input.email.trim().toLowerCase(),
      ...(phone ? { phone } : {}),
      fullName: input.fullName,
      role: input.role,
    },
  });
}

export interface UpdateProfileInput {
  fullName?: string;
  phone?: string;
  location?: string | null;
  bio?: string | null;
  avatarUrl?: string | null;
}

export async function updateProfileById(
  userId: string,
  input: UpdateProfileInput
) {
  return prisma.profile.update({
    where: { id: userId },
    data: {
      ...(input.fullName !== undefined ? { fullName: input.fullName } : {}),
      ...(input.phone !== undefined ? { phone: input.phone } : {}),
      ...(input.location !== undefined ? { location: input.location } : {}),
      ...(input.bio !== undefined ? { bio: input.bio } : {}),
      ...(input.avatarUrl !== undefined ? { avatarUrl: input.avatarUrl } : {}),
    },
    select: {
      id: true,
      role: true,
      fullName: true,
      email: true,
      phone: true,
      avatarUrl: true,
      location: true,
      bio: true,
      status: true,
      plan: true,
      verificationStatus: true,
      lastActiveAt: true,
      deletedAt: true,
      createdAt: true,
    },
  });
}
