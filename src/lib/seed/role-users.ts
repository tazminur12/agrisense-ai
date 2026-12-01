import { randomUUID } from "crypto";
import type { PlatformRole, SubscriptionPlan } from "@/types/admin";
import { getAppEnv, seedEmailDomain } from "@/lib/app-env";
import { hashPassword } from "@/lib/auth/password";
import { prisma } from "@/lib/prisma";

export type SeedUserSpec = {
  localPart: string;
  fullName: string;
  role: PlatformRole;
  plan: SubscriptionPlan;
  phone: string;
  location: string;
  /** Seed a sample farm for this user */
  withFarm?: boolean;
};

/** One account per platform role — email domain changes with APP_ENV. */
export const ROLE_SEED_USERS: SeedUserSpec[] = [
  {
    localPart: "admin",
    fullName: "AgriSense Admin",
    role: "super_admin",
    plan: "enterprise",
    phone: "01700000001",
    location: "Dhaka",
  },
  {
    localPart: "officer",
    fullName: "জেলা কৃষি কর্মকর্তা",
    role: "agriculture_officer",
    plan: "pro",
    phone: "01700000002",
    location: "Gazipur",
  },
  {
    localPart: "farmer",
    fullName: "করিম উদ্দিন",
    role: "farmer",
    plan: "free",
    phone: "01700000003",
    location: "Bogura",
    withFarm: true,
  },
  {
    localPart: "owner",
    fullName: "ফাতেমা বেগম",
    role: "farm_owner",
    plan: "pro",
    phone: "01700000004",
    location: "Jessore",
    withFarm: true,
  },
  {
    localPart: "buyer",
    fullName: "রহিম ট্রেডার্স",
    role: "buyer",
    plan: "free",
    phone: "01700000005",
    location: "Chattogram",
  },
  {
    localPart: "expert",
    fullName: "ড. সুমাইয়া আক্তার",
    role: "expert",
    plan: "pro",
    phone: "01700000006",
    location: "Mymensingh",
  },
  {
    localPart: "company",
    fullName: "AgroTech Ltd",
    role: "company",
    plan: "enterprise",
    phone: "01700000007",
    location: "Dhaka",
  },
  {
    localPart: "ngo",
    fullName: "Krishi Sahayata NGO",
    role: "ngo",
    plan: "pro",
    phone: "01700000008",
    location: "Rajshahi",
  },
  {
    localPart: "coop",
    fullName: "উত্তরবঙ্গ সমবায়",
    role: "cooperative",
    plan: "pro",
    phone: "01700000009",
    location: "Rangpur",
  },
];

export function defaultSeedPassword(): string {
  const fromEnv = process.env.SEED_PASSWORD?.trim();
  if (fromEnv) return fromEnv;
  switch (getAppEnv()) {
    case "demo":
      return "AgriSense!Demo1";
    case "staging":
      return "AgriSense!Staging1";
    default:
      return "AgriSense!Local1";
  }
}

export function emailForSeedUser(localPart: string): string {
  return `${localPart}@${seedEmailDomain()}`;
}

export type SeedUserResult = {
  email: string;
  role: PlatformRole;
  userId: string;
  created: boolean;
};

export async function upsertRoleSeedUsers(
  password = defaultSeedPassword()
): Promise<SeedUserResult[]> {
  const passwordHash = hashPassword(password);
  const results: SeedUserResult[] = [];

  for (const spec of ROLE_SEED_USERS) {
    const email = emailForSeedUser(spec.localPart);
    const existing = await prisma.profile.findFirst({
      where: { email },
      select: { id: true },
    });

    let userId: string;
    let created: boolean;

    if (existing) {
      userId = existing.id;
      created = false;
      await prisma.profile.update({
        where: { id: userId },
        data: {
          fullName: spec.fullName,
          phone: spec.phone,
          role: spec.role,
          plan: spec.plan,
          status: "active",
          location: spec.location,
          passwordHash,
          deletedAt: null,
          verificationStatus:
            spec.role === "agriculture_officer" ? "approved" : null,
        },
      });
    } else {
      userId = randomUUID();
      created = true;
      await prisma.profile.create({
        data: {
          id: userId,
          email,
          fullName: spec.fullName,
          phone: spec.phone,
          role: spec.role,
          plan: spec.plan,
          status: "active",
          location: spec.location,
          passwordHash,
          verificationStatus:
            spec.role === "agriculture_officer" ? "approved" : null,
        },
      });
    }

    if (spec.withFarm) {
      const farmCount = await prisma.farm.count({ where: { ownerId: userId } });
      if (farmCount === 0) {
        await prisma.farm.create({
          data: {
            ownerId: userId,
            name:
              getAppEnv() === "demo"
                ? `${spec.fullName} Demo Farm`
                : `${spec.fullName.split(" ")[0]} Farm`,
            location: spec.location,
            landSize: spec.role === "farm_owner" ? 5.5 : 2.0,
            landUnit: "acre",
            soilType: "loamy",
            currentCropBn: "ধান (বোরো)",
            currentCropEn: "Rice (Boro)",
          },
        });
      }
    }

    results.push({ email, role: spec.role, userId, created });
  }

  return results;
}
