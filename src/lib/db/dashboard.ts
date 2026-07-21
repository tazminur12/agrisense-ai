import { prisma } from "@/lib/prisma";

export async function getDashboardSnapshot(userId: string) {
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);

  const [
    profile,
    farms,
    diseaseReports,
    diseaseThisWeek,
    activeListings,
    pendingOrders,
    unpaidOrders,
    cropPlansCount,
    recentOrders,
    recentPlans,
  ] = await Promise.all([
    prisma.profile.findUnique({
      where: { id: userId },
      select: {
        fullName: true,
        location: true,
        avatarUrl: true,
      },
    }),
    prisma.farm.findMany({
      where: { ownerId: userId },
      select: {
        id: true,
        name: true,
        location: true,
        currentCropBn: true,
        currentCropEn: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.diseaseReport.findMany({
      where: { userId },
      select: {
        id: true,
        imageUrl: true,
        diseaseNameBn: true,
        diseaseNameEn: true,
        confidence: true,
        detectedAt: true,
        isHealthy: true,
      },
      orderBy: { detectedAt: "desc" },
      take: 8,
    }),
    prisma.diseaseReport.count({
      where: {
        userId,
        detectedAt: { gte: weekAgo },
        isHealthy: false,
      },
    }),
    prisma.marketplaceListing.count({
      where: { sellerId: userId, status: "active" },
    }),
    prisma.marketplaceOrder.count({
      where: {
        sellerId: userId,
        deliveryStatus: { notIn: ["delivered", "cancelled"] },
      },
    }),
    prisma.marketplaceOrder.count({
      where: {
        sellerId: userId,
        paymentStatus: { in: ["unpaid", "pending"] },
      },
    }),
    prisma.cropPlan.count({ where: { userId } }),
    prisma.marketplaceOrder.findMany({
      where: { sellerId: userId },
      select: {
        id: true,
        productNameBn: true,
        productNameEn: true,
        paymentStatus: true,
        deliveryStatus: true,
        totalAmount: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
      take: 3,
    }),
    prisma.cropPlan.findMany({
      where: { userId },
      select: {
        id: true,
        chosenCropBn: true,
        chosenCropEn: true,
        estimatedProfit: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
      take: 2,
    }),
  ]);

  return {
    profile,
    farms,
    diseaseReports,
    diseaseThisWeek,
    activeListings,
    pendingOrders,
    unpaidOrders,
    cropPlansCount,
    recentOrders,
    recentPlans,
  };
}
