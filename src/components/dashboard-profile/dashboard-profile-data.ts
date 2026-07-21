import type { UserRole } from "@/types";
import { userRoles } from "@/lib/auth-schemas";
import type { SubscriptionPlan } from "@/components/settings/settings-data";
import { mockUserProfile } from "@/components/settings/settings-data";
import {
  getListingsForUser,
  mockProfiles,
} from "@/components/profile/profile-data";
import { currentSubscriptionPlan } from "@/components/settings/settings-data";

export interface DashboardProfileStats {
  farms: number;
  diseaseScans: number;
  activeListings: number;
  rating: number;
  reviewCount: number;
}

export interface DashboardProfileActivity {
  id: string;
  titleKey: "dashboardProfile.activityDisease" | "dashboardProfile.activityListing" | "dashboardProfile.activityFarm" | "dashboardProfile.activityWeather";
  detailBn: string;
  detailEn: string;
  timestamp: string;
}

export interface DashboardUserProfile {
  id: string;
  nameBn: string;
  nameEn: string;
  role: UserRole;
  email: string;
  phone: string;
  locationBn: string;
  locationEn: string;
  bioBn: string;
  bioEn: string;
  avatarUrl?: string;
  bannerUrl?: string;
  verified: boolean;
  memberSinceYear: number;
  plan: SubscriptionPlan;
  stats: DashboardProfileStats;
}

const MOCK_PROFILE_ID = "seller-me";

function toDashboardRole(role: string | undefined): UserRole {
  if (role && userRoles.includes(role as UserRole)) {
    return role as UserRole;
  }
  return "farmer";
}

export const mockDashboardProfile: DashboardUserProfile = {
  id: MOCK_PROFILE_ID,
  nameBn: mockUserProfile.name,
  nameEn: "Karim Uddin",
  role: "farmer",
  email: mockUserProfile.email,
  phone: mockUserProfile.phone,
  locationBn: mockUserProfile.location,
  locationEn: "Rajshahi, Bangladesh",
  bioBn:
    "রাজশাহীর নিজস্ব খামার থেকে তাজা ধান, সবজি ও ফল সরবরাহ করি। AgriSense AI দিয়ে রোগ শনাক্ত ও আবহাওয়া পর্যবেক্ষণ করি।",
  bioEn:
    "I supply fresh rice, vegetables, and fruit from my farm in Rajshahi. I use AgriSense AI for disease detection and weather monitoring.",
  avatarUrl: mockProfiles.find((p) => p.id === MOCK_PROFILE_ID)?.avatarUrl,
  bannerUrl: mockProfiles.find((p) => p.id === MOCK_PROFILE_ID)?.bannerUrl,
  verified: true,
  memberSinceYear: 2024,
  plan: currentSubscriptionPlan,
  stats: {
    farms: 2,
    diseaseScans: 34,
    activeListings: getListingsForUser(MOCK_PROFILE_ID).length,
    rating: 4.7,
    reviewCount: 12,
  },
};

export const mockDashboardActivity: DashboardProfileActivity[] = [
  {
    id: "act-1",
    titleKey: "dashboardProfile.activityDisease",
    detailBn: "টমেটোর পাতায় ব্লাইট সন্দেহ — ৯২% নির্ভুলতা",
    detailEn: "Tomato leaf blight suspected — 92% confidence",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
  {
    id: "act-2",
    titleKey: "dashboardProfile.activityListing",
    detailBn: "জৈব টমেটো তালিকা আপডেট করা হয়েছে",
    detailEn: "Organic tomato listing updated",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(),
  },
  {
    id: "act-3",
    titleKey: "dashboardProfile.activityFarm",
    detailBn: "উত্তর মাঠে সেচের রেকর্ড যোগ",
    detailEn: "Irrigation record added to North Field",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 52).toISOString(),
  },
  {
    id: "act-4",
    titleKey: "dashboardProfile.activityWeather",
    detailBn: "আগামী ৪৮ ঘণ্টায় বৃষ্টির সতর্কতা",
    detailEn: "Rain alert for the next 48 hours",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
  },
];

export type DashboardProfileSource = "api" | "demo";

export type DashboardProfileLoadResult = {
  profile: DashboardUserProfile;
  source: DashboardProfileSource;
  demoReason?: "supabase_not_configured" | "unauthorized" | "not_found" | "network";
};

function mapApiProfile(apiProfile: {
  id: string;
  role: string;
  fullName: string;
  email: string;
  phone?: string | null;
  avatarUrl?: string | null;
  createdAt?: string;
  status?: string;
  verificationStatus?: string | null;
  location?: string | null;
  bio?: string | null;
}): DashboardUserProfile {
  const base = mockDashboardProfile;
  const role = toDashboardRole(apiProfile.role);

  return {
    ...base,
    id: apiProfile.id,
    nameBn: apiProfile.fullName,
    nameEn: apiProfile.fullName,
    email: apiProfile.email,
    phone: apiProfile.phone ?? base.phone,
    role,
    avatarUrl: apiProfile.avatarUrl ?? base.avatarUrl,
    locationBn: apiProfile.location ?? base.locationBn,
    locationEn: apiProfile.location ?? base.locationEn,
    bioBn: apiProfile.bio ?? base.bioBn,
    bioEn: apiProfile.bio ?? base.bioEn,
    verified:
      apiProfile.verificationStatus === "verified" ||
      apiProfile.status === "active",
    memberSinceYear: apiProfile.createdAt
      ? new Date(apiProfile.createdAt).getFullYear()
      : base.memberSinceYear,
  };
}

export async function fetchDashboardProfile(): Promise<DashboardProfileLoadResult> {
  try {
    const response = await fetch("/api/auth/profile", {
      credentials: "same-origin",
    });

    const data = (await response.json()) as {
      profile?: {
        id: string;
        role: string;
        fullName: string;
        email: string;
        phone?: string | null;
        avatarUrl?: string | null;
        createdAt?: string;
        status?: string;
        verificationStatus?: string | null;
        location?: string | null;
        bio?: string | null;
      } | null;
      error?: string;
    };

    if (response.ok && data.profile) {
      return {
        profile: mapApiProfile(data.profile),
        source: "api",
      };
    }

    if (response.status === 503 && data.error === "supabase_not_configured") {
      return {
        profile: mockDashboardProfile,
        source: "demo",
        demoReason: "supabase_not_configured",
      };
    }

    if (response.status === 401) {
      return {
        profile: mockDashboardProfile,
        source: "demo",
        demoReason: "unauthorized",
      };
    }

    if (response.status === 404) {
      return {
        profile: mockDashboardProfile,
        source: "demo",
        demoReason: "not_found",
      };
    }
  } catch {
    return {
      profile: mockDashboardProfile,
      source: "demo",
      demoReason: "network",
    };
  }

  return {
    profile: mockDashboardProfile,
    source: "demo",
    demoReason: "network",
  };
}
