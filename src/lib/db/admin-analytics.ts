import { prisma } from "@/lib/prisma";
import type { ServiceStatus, SubscriptionPlan } from "@/types/admin";

const PRO_MONTHLY = 999;
const ENTERPRISE_MONTHLY = 9999;
const DISEASE_COST_BDT = 1.5;
const CHAT_COST_BDT = 1.0;

export type AdminOverviewAnalytics = {
  source: "database";
  generatedAt: string;
  stats: {
    totalUsers: number;
    activeFarms: number;
    mrr: number;
    aiCallsToday: number;
    userGrowthPct: number;
    farmGrowthPct: number;
    mrrGrowthPct: number;
    aiCallsGrowthPct: number;
  };
  signupTrend: { date: string; signups: number }[];
  planDistribution: {
    plan: SubscriptionPlan;
    count: number;
  }[];
  recentActivity: {
    id: string;
    type: "signup" | "listing" | "disease" | "order";
    titleBn: string;
    titleEn: string;
    time: string;
  }[];
  systemHealth: {
    service: string;
    status: ServiceStatus;
    latencyMs: number;
  }[];
};

export type AdminAiAnalytics = {
  source: "database";
  generatedAt: string;
  days: number;
  apiUsage: {
    callsToday: number;
    callsMonth: number;
    estimatedCostMonth: number;
    currency: "BDT";
  };
  modelMetrics: {
    avgConfidence: number;
    avgResponseMs: number | null;
    satisfactionRate: number;
    detectionsToday: number;
    lowConfidenceCount: number;
  };
  dailyUsage: { date: string; calls: number; cost: number }[];
  feedbackTrend: { date: string; thumbsUp: number; thumbsDown: number }[];
  endpointBreakdown: {
    key: "disease" | "chat";
    labelBn: string;
    labelEn: string;
    pct: number;
    calls: number;
  }[];
  topDiseases: {
    nameBn: string;
    nameEn: string;
    count: number;
  }[];
  chatCategories: {
    categoryBn: string;
    categoryEn: string;
    count: number;
    satisfaction: number;
  }[];
  lowConfidenceQueue: {
    id: string;
    diseaseBn: string;
    diseaseEn: string;
    confidence: number;
    cropBn: string;
    cropEn: string;
    date: string;
    userId: string;
    userName: string;
    status: "pending" | "escalated";
  }[];
};

export type AdminBillingAnalytics = {
  source: "database";
  generatedAt: string;
  days: number;
  kpis: {
    mrr: number;
    activeSubs: number;
    churnPct: number;
    failedPayments: number;
    mrrGrowthPct: number;
  };
  revenueTrend: { date: string; mrr: number; newSubs: number }[];
  planDistribution: {
    plan: SubscriptionPlan;
    count: number;
    revenue: number;
  }[];
  subscriptions: {
    id: string;
    userId: string;
    userName: string;
    plan: SubscriptionPlan;
    status: "active" | "cancelled" | "failed";
    amount: number;
    startedAt: string;
    nextBillingAt: string | null;
  }[];
};

function startOfDay(d = new Date()) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

function daysAgoDate(n: number) {
  const d = startOfDay();
  d.setDate(d.getDate() - n);
  return d;
}

function dateKey(d: Date) {
  return d.toISOString().slice(0, 10);
}

function pctChange(current: number, previous: number) {
  if (previous <= 0) return current > 0 ? 100 : 0;
  return Math.round(((current - previous) / previous) * 1000) / 10;
}

function emptyDayMap(days: number) {
  const map = new Map<string, number>();
  for (let i = days - 1; i >= 0; i--) {
    map.set(dateKey(daysAgoDate(i)), 0);
  }
  return map;
}

function mrrFromCounts(pro: number, enterprise: number) {
  return pro * PRO_MONTHLY + enterprise * ENTERPRISE_MONTHLY;
}

function classifyChat(content: string): {
  categoryBn: string;
  categoryEn: string;
} {
  const text = content.toLowerCase();
  if (
    /disease|রোগ|পোকা|pest|fungus|blight|blast|দাগ|ছত্রাক/.test(text)
  ) {
    return { categoryBn: "রোগ ও পোকা", categoryEn: "Disease & Pests" };
  }
  if (/fertilizer|সার|সেচ|irrigation|urea|পানি|water/.test(text)) {
    return {
      categoryBn: "সার ও সেচ",
      categoryEn: "Fertilizer & Irrigation",
    };
  }
  if (/weather|বৃষ্টি|আবহাওয়া|rain|storm|তাপমাত্রা|temperature/.test(text)) {
    return { categoryBn: "আবহাওয়া", categoryEn: "Weather" };
  }
  if (/crop|ফসল|plant|রোপণ|variety|জাত|season|মৌসুম/.test(text)) {
    return { categoryBn: "ফসল নির্বাচন", categoryEn: "Crop Selection" };
  }
  return { categoryBn: "অন্যান্য", categoryEn: "Other" };
}

export async function getAdminOverviewAnalytics(): Promise<AdminOverviewAnalytics> {
  const now = new Date();
  const today = startOfDay(now);
  const yesterday = daysAgoDate(1);
  const monthAgo = daysAgoDate(30);
  const twoMonthsAgo = daysAgoDate(60);

  const dbStart = Date.now();
  const [
    totalUsers,
    usersPrevWindow,
    usersRecentWindow,
    activeFarms,
    farmsPrevWindow,
    farmsRecentWindow,
    planGroups,
    paidPrev,
    paidRecent,
    diseaseToday,
    diseaseYesterday,
    chatToday,
    chatYesterday,
    signupRows,
    recentProfiles,
    recentListings,
    recentDiseases,
    recentOrders,
  ] = await Promise.all([
    prisma.profile.count({ where: { deletedAt: null } }),
    prisma.profile.count({
      where: {
        deletedAt: null,
        createdAt: { gte: twoMonthsAgo, lt: monthAgo },
      },
    }),
    prisma.profile.count({
      where: { deletedAt: null, createdAt: { gte: monthAgo } },
    }),
    prisma.farm.count(),
    prisma.farm.count({
      where: { createdAt: { gte: twoMonthsAgo, lt: monthAgo } },
    }),
    prisma.farm.count({ where: { createdAt: { gte: monthAgo } } }),
    prisma.profile.groupBy({
      by: ["plan"],
      where: { deletedAt: null },
      _count: { _all: true },
    }),
    prisma.profile.count({
      where: {
        deletedAt: null,
        plan: { in: ["pro", "enterprise"] },
        createdAt: { gte: twoMonthsAgo, lt: monthAgo },
      },
    }),
    prisma.profile.count({
      where: {
        deletedAt: null,
        plan: { in: ["pro", "enterprise"] },
        createdAt: { gte: monthAgo },
      },
    }),
    prisma.diseaseReport.count({ where: { detectedAt: { gte: today } } }),
    prisma.diseaseReport.count({
      where: { detectedAt: { gte: yesterday, lt: today } },
    }),
    prisma.chatMessage.count({
      where: { role: "assistant", createdAt: { gte: today } },
    }),
    prisma.chatMessage.count({
      where: { role: "assistant", createdAt: { gte: yesterday, lt: today } },
    }),
    prisma.profile.findMany({
      where: { deletedAt: null, createdAt: { gte: daysAgoDate(29) } },
      select: { createdAt: true },
    }),
    prisma.profile.findMany({
      where: { deletedAt: null },
      orderBy: { createdAt: "desc" },
      take: 4,
      select: { id: true, fullName: true, createdAt: true },
    }),
    prisma.marketplaceListing.findMany({
      orderBy: { createdAt: "desc" },
      take: 3,
      select: {
        id: true,
        nameBn: true,
        nameEn: true,
        createdAt: true,
      },
    }),
    prisma.diseaseReport.findMany({
      orderBy: { detectedAt: "desc" },
      take: 3,
      select: {
        id: true,
        diseaseNameBn: true,
        diseaseNameEn: true,
        detectedAt: true,
      },
    }),
    prisma.marketplaceOrder.findMany({
      orderBy: { createdAt: "desc" },
      take: 2,
      select: {
        id: true,
        productNameBn: true,
        productNameEn: true,
        createdAt: true,
      },
    }),
  ]);
  const dbLatency = Date.now() - dbStart;

  const planMap: Record<SubscriptionPlan, number> = {
    free: 0,
    pro: 0,
    enterprise: 0,
  };
  for (const row of planGroups) {
    const plan =
      row.plan === "pro" || row.plan === "enterprise" ? row.plan : "free";
    planMap[plan] += row._count._all;
  }

  const mrr = mrrFromCounts(planMap.pro, planMap.enterprise);
  const aiCallsToday = diseaseToday + chatToday;
  const aiCallsYesterday = diseaseYesterday + chatYesterday;

  const signupMap = emptyDayMap(30);
  for (const row of signupRows) {
    const key = dateKey(row.createdAt);
    if (signupMap.has(key)) {
      signupMap.set(key, (signupMap.get(key) ?? 0) + 1);
    }
  }

  const recentActivity = [
    ...recentProfiles.map((p) => ({
      id: `signup-${p.id}`,
      type: "signup" as const,
      titleBn: `নতুন নিবন্ধন: ${p.fullName?.trim() || "ব্যবহারকারী"}`,
      titleEn: `New signup: ${p.fullName?.trim() || "User"}`,
      time: p.createdAt.toISOString(),
    })),
    ...recentListings.map((l) => ({
      id: `listing-${l.id}`,
      type: "listing" as const,
      titleBn: `নতুন লিস্টিং: ${l.nameBn}`,
      titleEn: `New listing: ${l.nameEn}`,
      time: l.createdAt.toISOString(),
    })),
    ...recentDiseases.map((d) => ({
      id: `disease-${d.id}`,
      type: "disease" as const,
      titleBn: `রোগ শনাক্ত: ${d.diseaseNameBn}`,
      titleEn: `Disease detected: ${d.diseaseNameEn}`,
      time: d.detectedAt.toISOString(),
    })),
    ...recentOrders.map((o) => ({
      id: `order-${o.id}`,
      type: "order" as const,
      titleBn: `নতুন অর্ডার: ${o.productNameBn}`,
      titleEn: `New order: ${o.productNameEn}`,
      time: o.createdAt.toISOString(),
    })),
  ]
    .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
    .slice(0, 8);

  const systemHealth: AdminOverviewAnalytics["systemHealth"] = [
    {
      service: "Database",
      status: dbLatency < 800 ? "healthy" : dbLatency < 2000 ? "degraded" : "down",
      latencyMs: dbLatency,
    },
    {
      service: "Gemini API",
      status: process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY
        ? "healthy"
        : process.env.OPENAI_API_KEY
          ? "healthy"
          : "degraded",
      latencyMs: 0,
    },
    {
      service: "OpenWeather",
      status: process.env.OPENWEATHER_API_KEY ? "healthy" : "degraded",
      latencyMs: 0,
    },
  ];

  return {
    source: "database",
    generatedAt: now.toISOString(),
    stats: {
      totalUsers,
      activeFarms,
      mrr,
      aiCallsToday,
      userGrowthPct: pctChange(usersRecentWindow, usersPrevWindow),
      farmGrowthPct: pctChange(farmsRecentWindow, farmsPrevWindow),
      mrrGrowthPct: pctChange(paidRecent, paidPrev),
      aiCallsGrowthPct: pctChange(aiCallsToday, aiCallsYesterday),
    },
    signupTrend: Array.from(signupMap.entries()).map(([date, signups]) => ({
      date,
      signups,
    })),
    planDistribution: (
      ["free", "pro", "enterprise"] as SubscriptionPlan[]
    ).map((plan) => ({ plan, count: planMap[plan] })),
    recentActivity,
    systemHealth,
  };
}

export async function getAdminAiAnalytics(
  days = 14
): Promise<AdminAiAnalytics> {
  const safeDays = Math.min(Math.max(days, 7), 90);
  const now = new Date();
  const today = startOfDay(now);
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const rangeStart = daysAgoDate(safeDays - 1);

  const [
    diseaseToday,
    chatToday,
    diseaseMonth,
    chatMonth,
    diseaseInRange,
    chatInRange,
    feedbackRows,
    confidenceAgg,
    lowConfidenceCount,
    topDiseaseGroups,
    lowConfidenceRows,
    recentUserMessages,
  ] = await Promise.all([
    prisma.diseaseReport.count({ where: { detectedAt: { gte: today } } }),
    prisma.chatMessage.count({
      where: { role: "assistant", createdAt: { gte: today } },
    }),
    prisma.diseaseReport.count({
      where: { detectedAt: { gte: monthStart } },
    }),
    prisma.chatMessage.count({
      where: { role: "assistant", createdAt: { gte: monthStart } },
    }),
    prisma.diseaseReport.findMany({
      where: { detectedAt: { gte: rangeStart } },
      select: { detectedAt: true },
    }),
    prisma.chatMessage.findMany({
      where: { role: "assistant", createdAt: { gte: rangeStart } },
      select: { createdAt: true },
    }),
    prisma.chatMessage.findMany({
      where: {
        role: "assistant",
        createdAt: { gte: rangeStart },
        feedback: { not: null },
      },
      select: { createdAt: true, feedback: true },
    }),
    prisma.diseaseReport.aggregate({
      where: { detectedAt: { gte: rangeStart } },
      _avg: { confidence: true },
    }),
    prisma.diseaseReport.count({
      where: {
        OR: [{ isLowConfidence: true }, { confidence: { lt: 55 } }],
        detectedAt: { gte: daysAgoDate(14) },
      },
    }),
    prisma.diseaseReport.groupBy({
      by: ["diseaseSlug", "diseaseNameBn", "diseaseNameEn"],
      where: { isHealthy: false, detectedAt: { gte: daysAgoDate(90) } },
      _count: { _all: true },
    }),
    prisma.diseaseReport.findMany({
      where: {
        OR: [{ isLowConfidence: true }, { confidence: { lt: 55 } }],
      },
      orderBy: { detectedAt: "desc" },
      take: 8,
      select: {
        id: true,
        diseaseNameBn: true,
        diseaseNameEn: true,
        confidence: true,
        cropNameBn: true,
        cropNameEn: true,
        detectedAt: true,
        userId: true,
        user: { select: { fullName: true } },
        status: true,
      },
    }),
    prisma.chatMessage.findMany({
      where: { role: "user", createdAt: { gte: daysAgoDate(30) } },
      select: { content: true, feedback: true },
      take: 400,
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const callMap = emptyDayMap(safeDays);
  const costMap = emptyDayMap(safeDays);
  for (const row of diseaseInRange) {
    const key = dateKey(row.detectedAt);
    if (!callMap.has(key)) continue;
    callMap.set(key, (callMap.get(key) ?? 0) + 1);
    costMap.set(key, (costMap.get(key) ?? 0) + DISEASE_COST_BDT);
  }
  for (const row of chatInRange) {
    const key = dateKey(row.createdAt);
    if (!callMap.has(key)) continue;
    callMap.set(key, (callMap.get(key) ?? 0) + 1);
    costMap.set(key, (costMap.get(key) ?? 0) + CHAT_COST_BDT);
  }

  const feedbackMap = new Map<string, { thumbsUp: number; thumbsDown: number }>();
  for (let i = safeDays - 1; i >= 0; i--) {
    feedbackMap.set(dateKey(daysAgoDate(i)), { thumbsUp: 0, thumbsDown: 0 });
  }
  for (const row of feedbackRows) {
    const key = dateKey(row.createdAt);
    const bucket = feedbackMap.get(key);
    if (!bucket) continue;
    if (row.feedback === "up") bucket.thumbsUp += 1;
    if (row.feedback === "down") bucket.thumbsDown += 1;
  }

  const diseaseCalls = diseaseMonth;
  const chatCalls = chatMonth;
  const totalEndpoint = diseaseCalls + chatCalls;
  const endpointBreakdown: AdminAiAnalytics["endpointBreakdown"] = [
    {
      key: "disease",
      labelBn: "রোগ শনাক্ত",
      labelEn: "Disease detection",
      calls: diseaseCalls,
      pct: totalEndpoint
        ? Math.round((diseaseCalls / totalEndpoint) * 100)
        : 0,
    },
    {
      key: "chat",
      labelBn: "চ্যাট সহকারী",
      labelEn: "Chat assistant",
      calls: chatCalls,
      pct: totalEndpoint ? Math.round((chatCalls / totalEndpoint) * 100) : 0,
    },
  ];

  const categoryMap = new Map<
    string,
    { categoryBn: string; categoryEn: string; count: number; up: number; down: number }
  >();
  for (const msg of recentUserMessages) {
    const cat = classifyChat(msg.content);
    const key = cat.categoryEn;
    const existing = categoryMap.get(key) ?? {
      ...cat,
      count: 0,
      up: 0,
      down: 0,
    };
    existing.count += 1;
    categoryMap.set(key, existing);
  }
  // Attach feedback from assistant messages by day is imperfect; use overall feedback rate as base
  const totalUp = feedbackRows.filter((f) => f.feedback === "up").length;
  const totalDown = feedbackRows.filter((f) => f.feedback === "down").length;
  const baseSatisfaction =
    totalUp + totalDown > 0
      ? Math.round((totalUp / (totalUp + totalDown)) * 100)
      : 0;

  const chatCategories = Array.from(categoryMap.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 4)
    .map((c) => ({
      categoryBn: c.categoryBn,
      categoryEn: c.categoryEn,
      count: c.count,
      satisfaction: baseSatisfaction || 0,
    }));

  const avgConfidence = confidenceAgg._avg.confidence;
  const satisfactionRate = baseSatisfaction;

  return {
    source: "database",
    generatedAt: now.toISOString(),
    days: safeDays,
    apiUsage: {
      callsToday: diseaseToday + chatToday,
      callsMonth: diseaseMonth + chatMonth,
      estimatedCostMonth: Math.round(
        diseaseMonth * DISEASE_COST_BDT + chatMonth * CHAT_COST_BDT
      ),
      currency: "BDT",
    },
    modelMetrics: {
      avgConfidence: avgConfidence ? Math.round(avgConfidence * 10) / 10 : 0,
      avgResponseMs: null,
      satisfactionRate,
      detectionsToday: diseaseToday,
      lowConfidenceCount,
    },
    dailyUsage: Array.from(callMap.entries()).map(([date, calls]) => ({
      date,
      calls,
      cost: Math.round(costMap.get(date) ?? 0),
    })),
    feedbackTrend: Array.from(feedbackMap.entries()).map(([date, v]) => ({
      date,
      thumbsUp: v.thumbsUp,
      thumbsDown: v.thumbsDown,
    })),
    endpointBreakdown,
    topDiseases: [...topDiseaseGroups]
      .sort((a, b) => b._count._all - a._count._all)
      .slice(0, 5)
      .map((d) => ({
        nameBn: d.diseaseNameBn,
        nameEn: d.diseaseNameEn,
        count: d._count._all,
      })),
    chatCategories,
    lowConfidenceQueue: lowConfidenceRows.map((row) => ({
      id: row.id,
      diseaseBn: row.diseaseNameBn,
      diseaseEn: row.diseaseNameEn,
      confidence: Math.round(row.confidence),
      cropBn: row.cropNameBn,
      cropEn: row.cropNameEn,
      date: row.detectedAt.toISOString(),
      userId: row.userId,
      userName: row.user.fullName?.trim() || "—",
      status: row.status === "escalated" ? "escalated" : "pending",
    })),
  };
}

export async function getAdminBillingAnalytics(
  days = 30
): Promise<AdminBillingAnalytics> {
  const safeDays = Math.min(Math.max(days, 7), 90);
  const now = new Date();
  const monthAgo = daysAgoDate(30);
  const twoMonthsAgo = daysAgoDate(60);
  const rangeStart = daysAgoDate(safeDays - 1);

  const [planGroups, paidProfiles, paidRecent, paidPrev] = await Promise.all([
    prisma.profile.groupBy({
      by: ["plan"],
      where: { deletedAt: null },
      _count: { _all: true },
    }),
    prisma.profile.findMany({
      where: {
        deletedAt: null,
        plan: { in: ["pro", "enterprise"] },
      },
      select: {
        id: true,
        fullName: true,
        plan: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { updatedAt: "desc" },
      take: 100,
    }),
    prisma.profile.count({
      where: {
        deletedAt: null,
        plan: { in: ["pro", "enterprise"] },
        createdAt: { gte: monthAgo },
      },
    }),
    prisma.profile.count({
      where: {
        deletedAt: null,
        plan: { in: ["pro", "enterprise"] },
        createdAt: { gte: twoMonthsAgo, lt: monthAgo },
      },
    }),
  ]);

  const planMap: Record<SubscriptionPlan, number> = {
    free: 0,
    pro: 0,
    enterprise: 0,
  };
  for (const row of planGroups) {
    const plan =
      row.plan === "pro" || row.plan === "enterprise" ? row.plan : "free";
    planMap[plan] += row._count._all;
  }

  const mrr = mrrFromCounts(planMap.pro, planMap.enterprise);
  const activeSubs = planMap.pro + planMap.enterprise;

  const newSubsMap = emptyDayMap(safeDays);
  for (const p of paidProfiles) {
    if (p.createdAt < rangeStart) continue;
    const key = dateKey(p.createdAt);
    if (newSubsMap.has(key)) {
      newSubsMap.set(key, (newSubsMap.get(key) ?? 0) + 1);
    }
  }

  // Approximate cumulative MRR growth over the window from new paid signups
  let runningNew = 0;
  const revenueTrend = Array.from(newSubsMap.entries()).map(([date, newSubs]) => {
    runningNew += newSubs;
    // baseline = current MRR - recent window additions valued at pro price (approx)
    const approxMrr = Math.max(mrr - (paidRecent - runningNew) * PRO_MONTHLY, 0);
    return { date, mrr: approxMrr, newSubs };
  });

  const cancelled = paidProfiles.filter((p) => p.status === "suspended").length;
  const churnPct =
    activeSubs + cancelled > 0
      ? Math.round((cancelled / (activeSubs + cancelled)) * 1000) / 10
      : 0;

  return {
    source: "database",
    generatedAt: now.toISOString(),
    days: safeDays,
    kpis: {
      mrr,
      activeSubs,
      churnPct,
      failedPayments: 0,
      mrrGrowthPct: pctChange(paidRecent, paidPrev),
    },
    revenueTrend,
    planDistribution: (["free", "pro", "enterprise"] as SubscriptionPlan[]).map(
      (plan) => ({
        plan,
        count: planMap[plan],
        revenue:
          plan === "pro"
            ? planMap.pro * PRO_MONTHLY
            : plan === "enterprise"
              ? planMap.enterprise * ENTERPRISE_MONTHLY
              : 0,
      })
    ),
    subscriptions: paidProfiles.map((p) => {
      const plan = (p.plan === "enterprise" ? "enterprise" : "pro") as
        | "pro"
        | "enterprise";
      const amount = plan === "enterprise" ? ENTERPRISE_MONTHLY : PRO_MONTHLY;
      const next = new Date(p.updatedAt);
      next.setDate(next.getDate() + 30);
      return {
        id: `sub-${p.id}`,
        userId: p.id,
        userName: p.fullName?.trim() || "—",
        plan,
        status: p.status === "suspended" ? "cancelled" : "active",
        amount,
        startedAt: p.createdAt.toISOString(),
        nextBillingAt: p.status === "suspended" ? null : next.toISOString(),
      };
    }),
  };
}
