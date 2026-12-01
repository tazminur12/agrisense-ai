/** Schema-ready marketing campaigns — promo + referral automation. */

export type CampaignType = "promo" | "referral" | "hybrid";
export type CampaignStatus =
  | "draft"
  | "scheduled"
  | "active"
  | "paused"
  | "ended";

export interface CampaignAutomation {
  /** Auto-activate when startAt is reached */
  autoActivate: boolean;
  /** Auto-pause/end when endAt is reached */
  autoEnd: boolean;
  /** Issue referee discount at signup (referral/hybrid) */
  rewardOnSignup: boolean;
  /** Credit referrer after friend's first paid checkout */
  rewardOnFirstPayment: boolean;
  /** Push in-app toast when campaign goes live */
  notifyOnLaunch: boolean;
  /** Cap total redemptions (null = unlimited) */
  maxRedemptions: number | null;
}

export interface Campaign {
  id: string;
  code: string;
  type: CampaignType;
  status: CampaignStatus;
  titleBn: string;
  titleEn: string;
  descBn: string;
  descEn: string;
  /** Percent off for referee / promo user */
  discountPercent: number;
  /** Flat BDT credit for referrer when friend pays */
  referrerRewardBdt: number;
  /** Flat BDT credit for referee at signup (in addition to % when hybrid) */
  refereeCreditBdt: number;
  startAt: string;
  endAt: string;
  uses: number;
  automation: CampaignAutomation;
  createdAt: string;
  channelBn: string;
  channelEn: string;
}

export interface ReferralInvite {
  id: string;
  refereeNameBn: string;
  refereeNameEn: string;
  status: "pending" | "signed_up" | "paid" | "rewarded";
  createdAt: string;
  rewardedAt?: string;
  rewardBdt?: number;
}

export interface UserReferralProfile {
  code: string;
  sharePath: string;
  invited: number;
  converted: number;
  earnedBdt: number;
  pendingBdt: number;
  invites: ReferralInvite[];
}

const CAMPAIGN_PATCHES_KEY = "agrisense-campaign-patches";
const CAMPAIGN_CREATED_KEY = "agrisense-campaign-created";
const PENDING_REF_KEY = "agrisense-pending-referral";
const APPLIED_CAMPAIGN_KEY = "agrisense-applied-campaign";

function daysFromNow(days: number): string {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d.toISOString();
}

function daysAgo(days: number): string {
  return daysFromNow(-days);
}

export const initialCampaigns: Campaign[] = [
  {
    id: "camp-agri10",
    code: "AGRI10",
    type: "promo",
    status: "active",
    titleBn: "লঞ্চ ডিসকাউন্ট AGRI10",
    titleEn: "Launch discount AGRI10",
    descBn: "চেকআউটে ১০% ছাড় — আগে ম্যানুয়াল ছিল, এখন ক্যাম্পেইন থেকে অটো যাচাই।",
    descEn: "10% off at checkout — previously hardcoded, now campaign-validated.",
    discountPercent: 10,
    referrerRewardBdt: 0,
    refereeCreditBdt: 0,
    startAt: daysAgo(30),
    endAt: daysFromNow(60),
    uses: 218,
    automation: {
      autoActivate: true,
      autoEnd: true,
      rewardOnSignup: false,
      rewardOnFirstPayment: false,
      notifyOnLaunch: true,
      maxRedemptions: 5000,
    },
    createdAt: daysAgo(45),
    channelBn: "চেকআউট + প্রাইসিং",
    channelEn: "Checkout + pricing",
  },
  {
    id: "camp-refer-farmer",
    code: "REF-FARMER",
    type: "referral",
    status: "active",
    titleBn: "কৃষক রেফারেল প্রোগ্রাম",
    titleEn: "Farmer referral program",
    descBn: "বন্ধুকে আমন্ত্রণ জানান — সে পায় ছাড়, আপনি পান ক্রেডিট।",
    descEn: "Invite a friend — they get a discount, you earn credit.",
    discountPercent: 15,
    referrerRewardBdt: 100,
    refereeCreditBdt: 50,
    startAt: daysAgo(14),
    endAt: daysFromNow(120),
    uses: 64,
    automation: {
      autoActivate: true,
      autoEnd: true,
      rewardOnSignup: true,
      rewardOnFirstPayment: true,
      notifyOnLaunch: true,
      maxRedemptions: null,
    },
    createdAt: daysAgo(20),
    channelBn: "সেটিংস → রেফারেল + রেজিস্টার ?ref=",
    channelEn: "Settings → Referral + register ?ref=",
  },
  {
    id: "camp-boro-hybrid",
    code: "BORO25",
    type: "hybrid",
    status: "scheduled",
    titleBn: "বোরো মৌসুম হাইব্রিড",
    titleEn: "Boro season hybrid",
    descBn: "প্রোমো + রেফারেল — নির্ধারিত তারিখে অটো চালু হবে।",
    descEn: "Promo + referral — auto-activates on the scheduled date.",
    discountPercent: 25,
    referrerRewardBdt: 150,
    refereeCreditBdt: 75,
    startAt: daysFromNow(7),
    endAt: daysFromNow(90),
    uses: 0,
    automation: {
      autoActivate: true,
      autoEnd: true,
      rewardOnSignup: true,
      rewardOnFirstPayment: true,
      notifyOnLaunch: true,
      maxRedemptions: 1000,
    },
    createdAt: daysAgo(2),
    channelBn: "SMS + অ্যাপ নোটিফ",
    channelEn: "SMS + in-app notify",
  },
  {
    id: "camp-ended-launch",
    code: "LAUNCH100",
    type: "promo",
    status: "ended",
    titleBn: "লঞ্চ ফ্রি মাস",
    titleEn: "Launch free month",
    descBn: "মেয়াদ শেষ — অটো-এন্ড রুল কাজ করেছে।",
    descEn: "Ended — auto-end rule already fired.",
    discountPercent: 100,
    referrerRewardBdt: 0,
    refereeCreditBdt: 0,
    startAt: daysAgo(200),
    endAt: daysAgo(60),
    uses: 500,
    automation: {
      autoActivate: true,
      autoEnd: true,
      rewardOnSignup: false,
      rewardOnFirstPayment: false,
      notifyOnLaunch: false,
      maxRedemptions: 500,
    },
    createdAt: daysAgo(210),
    channelBn: "ল্যান্ডিং",
    channelEn: "Landing",
  },
];

export const mockUserReferralProfile: UserReferralProfile = {
  code: "KARIM7F",
  sharePath: "/register?ref=KARIM7F",
  invited: 8,
  converted: 3,
  earnedBdt: 300,
  pendingBdt: 100,
  invites: [
    {
      id: "ri-1",
      refereeNameBn: "রহিম উদ্দিন",
      refereeNameEn: "Rahim Uddin",
      status: "rewarded",
      createdAt: daysAgo(20),
      rewardedAt: daysAgo(12),
      rewardBdt: 100,
    },
    {
      id: "ri-2",
      refereeNameBn: "সালমা খাতুন",
      refereeNameEn: "Salma Khatun",
      status: "rewarded",
      createdAt: daysAgo(15),
      rewardedAt: daysAgo(8),
      rewardBdt: 100,
    },
    {
      id: "ri-3",
      refereeNameBn: "জাহিদ হাসান",
      refereeNameEn: "Jahid Hasan",
      status: "paid",
      createdAt: daysAgo(6),
      rewardBdt: 100,
    },
    {
      id: "ri-4",
      refereeNameBn: "নূরজাহান বেগম",
      refereeNameEn: "Nurjahan Begum",
      status: "signed_up",
      createdAt: daysAgo(2),
    },
    {
      id: "ri-5",
      refereeNameBn: "করিম ভাইয়ের বন্ধু",
      refereeNameEn: "Pending invite",
      status: "pending",
      createdAt: daysAgo(1),
    },
  ],
};

export type CodeValidationResult =
  | {
      ok: true;
      campaign: Campaign;
      discountPercent: number;
      source: "promo" | "referral" | "hybrid";
    }
  | {
      ok: false;
      reason:
        | "empty"
        | "not_found"
        | "inactive"
        | "expired"
        | "not_started"
        | "exhausted";
    };

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

export function loadCampaigns(): Campaign[] {
  const patches = readJson<Record<string, Partial<Campaign>>>(
    CAMPAIGN_PATCHES_KEY,
    {}
  );
  const created = readJson<Campaign[]>(CAMPAIGN_CREATED_KEY, []);
  return [...initialCampaigns, ...created].map((c) => ({
    ...c,
    ...patches[c.id],
  }));
}

export function getCampaignById(id: string): Campaign | undefined {
  return loadCampaigns().find((c) => c.id === id);
}

export function patchCampaign(id: string, patch: Partial<Campaign>) {
  const patches = readJson<Record<string, Partial<Campaign>>>(
    CAMPAIGN_PATCHES_KEY,
    {}
  );
  writeJson(CAMPAIGN_PATCHES_KEY, {
    ...patches,
    [id]: { ...patches[id], ...patch },
  });
}

export function createCampaign(
  input: Omit<Campaign, "id" | "uses" | "createdAt"> & { uses?: number }
): Campaign {
  const campaign: Campaign = {
    ...input,
    id: `camp-${Date.now()}`,
    uses: input.uses ?? 0,
    createdAt: new Date().toISOString(),
  };
  const created = readJson<Campaign[]>(CAMPAIGN_CREATED_KEY, []);
  writeJson(CAMPAIGN_CREATED_KEY, [...created, campaign]);
  return campaign;
}

/** Apply scheduled auto-activate / auto-end rules. */
export function runCampaignAutomation(
  campaigns: Campaign[],
  now = new Date()
): { campaigns: Campaign[]; activatedIds: string[]; endedIds: string[] } {
  const activatedIds: string[] = [];
  const endedIds: string[] = [];
  const next = campaigns.map((c) => {
    const start = new Date(c.startAt).getTime();
    const end = new Date(c.endAt).getTime();
    const t = now.getTime();

    if (
      c.automation.autoActivate &&
      (c.status === "draft" || c.status === "scheduled") &&
      t >= start &&
      t <= end
    ) {
      activatedIds.push(c.id);
      const updated = { ...c, status: "active" as const };
      patchCampaign(c.id, { status: "active" });
      return updated;
    }

    if (
      c.automation.autoEnd &&
      (c.status === "active" || c.status === "paused" || c.status === "scheduled") &&
      t > end
    ) {
      endedIds.push(c.id);
      const updated = { ...c, status: "ended" as const };
      patchCampaign(c.id, { status: "ended" });
      return updated;
    }

    return c;
  });

  return { campaigns: next, activatedIds, endedIds };
}

export function findCampaignByCode(
  code: string,
  campaigns = loadCampaigns()
): Campaign | undefined {
  const normalized = code.trim().toUpperCase();
  if (!normalized) return undefined;
  return campaigns.find((c) => c.code.toUpperCase() === normalized);
}

export function findReferralCampaign(
  campaigns = loadCampaigns()
): Campaign | undefined {
  return campaigns.find(
    (c) =>
      (c.type === "referral" || c.type === "hybrid") && c.status === "active"
  );
}

export function validateCampaignCode(
  rawCode: string,
  campaigns = loadCampaigns(),
  now = new Date()
): CodeValidationResult {
  const code = rawCode.trim().toUpperCase();
  if (!code) return { ok: false, reason: "empty" };

  // Personal referral codes map to the active referral campaign
  if (code === mockUserReferralProfile.code.toUpperCase()) {
    const referral = findReferralCampaign(campaigns);
    if (!referral) return { ok: false, reason: "inactive" };
    return validateCampaignCode(referral.code, campaigns, now);
  }

  const campaign = findCampaignByCode(code, campaigns);
  if (!campaign) return { ok: false, reason: "not_found" };

  const t = now.getTime();
  if (t < new Date(campaign.startAt).getTime()) {
    return { ok: false, reason: "not_started" };
  }
  if (t > new Date(campaign.endAt).getTime() || campaign.status === "ended") {
    return { ok: false, reason: "expired" };
  }
  if (campaign.status !== "active") {
    return { ok: false, reason: "inactive" };
  }
  if (
    campaign.automation.maxRedemptions != null &&
    campaign.uses >= campaign.automation.maxRedemptions
  ) {
    return { ok: false, reason: "exhausted" };
  }

  return {
    ok: true,
    campaign,
    discountPercent: campaign.discountPercent,
    source:
      campaign.type === "promo"
        ? "promo"
        : campaign.type === "referral"
          ? "referral"
          : "hybrid",
  };
}

export function savePendingReferral(code: string) {
  writeJson(PENDING_REF_KEY, { code: code.trim().toUpperCase(), at: new Date().toISOString() });
}

export function loadPendingReferral(): string | null {
  const data = readJson<{ code?: string } | null>(PENDING_REF_KEY, null);
  return data?.code ?? null;
}

export function clearPendingReferral() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(PENDING_REF_KEY);
  } catch {
    // ignore
  }
}

export function saveAppliedCampaign(payload: {
  campaignId: string;
  code: string;
  discountPercent: number;
}) {
  writeJson(APPLIED_CAMPAIGN_KEY, payload);
}

export function loadAppliedCampaign(): {
  campaignId: string;
  code: string;
  discountPercent: number;
} | null {
  return readJson(APPLIED_CAMPAIGN_KEY, null);
}

export function getShareMessage(profile: UserReferralProfile, lang: "bn" | "en") {
  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://agrisense.ai";
  const link = `${origin}${profile.sharePath}`;
  if (lang === "bn") {
    return `AgriSense AI-তে যোগ দিন — আমার কোড ${profile.code} দিয়ে সাইন আপ করলে ছাড় পাবেন। লিংক: ${link}`;
  }
  return `Join AgriSense AI with my code ${profile.code} for a discount. Link: ${link}`;
}
