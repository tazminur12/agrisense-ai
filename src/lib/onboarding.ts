import { updateCurrentProfile } from "@/lib/auth/profile";
import { createFarmOnApi } from "@/lib/farms/client";
import { isSupabaseConfigured } from "@/lib/platform-demo";
import type { LandUnit } from "@/components/farms/farms-data";
import type { UserRole } from "@/types";

export const ONBOARDING_PENDING_KEY = "agrisense-onboarding-pending";
export const ONBOARDING_STATUS_KEY = "agrisense-onboarding-status";
export const ONBOARDING_PROFILE_KEY = "agrisense-onboarding-profile";

export type OnboardingStatus = "pending" | "complete" | "skipped";

export interface OnboardingPendingData {
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
}

export interface OnboardingFarmData {
  name: string;
  location: string;
  landSize: number;
  landUnit: LandUnit;
  skipped: boolean;
}

export interface OnboardingNotificationPrefs {
  fertilizerIrrigation: boolean;
  weatherAlerts: boolean;
  marketPrices: boolean;
}

export interface OnboardingProfilePayload {
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  notifications: OnboardingNotificationPrefs;
  farm: OnboardingFarmData | null;
  completedAt: string;
}

export type WizardStep =
  | "welcome"
  | "role"
  | "farm"
  | "notifications"
  | "complete";

export function getWizardSteps(role?: UserRole): WizardStep[] {
  const steps: WizardStep[] = ["welcome", "role"];
  if (role !== "buyer") steps.push("farm");
  steps.push("notifications", "complete");
  return steps;
}

export function getProgressSteps(role?: UserRole): WizardStep[] {
  const steps = getWizardSteps(role);
  return steps.filter((s) => s !== "complete");
}

export function readPendingOnboarding(): OnboardingPendingData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(ONBOARDING_PENDING_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as OnboardingPendingData;
  } catch {
    return null;
  }
}

export function writePendingOnboarding(data: OnboardingPendingData) {
  sessionStorage.setItem(ONBOARDING_PENDING_KEY, JSON.stringify(data));
}

export function clearPendingOnboarding() {
  sessionStorage.removeItem(ONBOARDING_PENDING_KEY);
}

export function getOnboardingStatus(): OnboardingStatus | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ONBOARDING_STATUS_KEY) as OnboardingStatus | null;
}

export function setOnboardingStatus(status: OnboardingStatus) {
  localStorage.setItem(ONBOARDING_STATUS_KEY, status);
}

export function isOnboardingDone(): boolean {
  const status = getOnboardingStatus();
  return status === "complete" || status === "skipped";
}

export async function saveOnboardingProfile(
  payload: OnboardingProfilePayload
): Promise<void> {
  if (isSupabaseConfigured()) {
    const location = payload.farm?.location?.trim();
    await updateCurrentProfile({
      fullName: payload.fullName,
      phone: payload.phone,
      ...(location ? { location } : {}),
    });

    if (payload.farm && !payload.farm.skipped) {
      await createFarmOnApi({
        name: payload.farm.name,
        location: payload.farm.location,
        landSize: payload.farm.landSize,
        landUnit: payload.farm.landUnit,
        soilType: "loam",
      });
    }
  } else {
    await new Promise((resolve) => setTimeout(resolve, 900));
  }

  localStorage.setItem(ONBOARDING_PROFILE_KEY, JSON.stringify(payload));
  setOnboardingStatus("complete");
  clearPendingOnboarding();
}

export function skipOnboarding() {
  setOnboardingStatus("skipped");
  clearPendingOnboarding();
}
