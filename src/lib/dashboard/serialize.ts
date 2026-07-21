import type { DashboardData, WeatherCondition } from "@/components/dashboard/dashboard-data";
import type { getDashboardSnapshot } from "@/lib/db/dashboard";

type Snapshot = Awaited<ReturnType<typeof getDashboardSnapshot>>;

function daysAgoIso(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(12, 0, 0, 0);
  return d.toISOString();
}

function estimateWeather(location: string | null | undefined): {
  temperatureC: number;
  condition: WeatherCondition;
} {
  const month = new Date().getMonth(); // 0-11
  // Rough Bangladesh seasonal heuristic until OpenWeather is wired
  if (month >= 5 && month <= 8) {
    return { temperatureC: 31, condition: "rainy" };
  }
  if (month >= 11 || month <= 1) {
    return { temperatureC: 22, condition: "sunny" };
  }
  if (location?.toLowerCase().includes("খুলনা") || location?.toLowerCase().includes("khulna")) {
    return { temperatureC: 30, condition: "cloudy" };
  }
  return { temperatureC: 29, condition: "cloudy" };
}

function buildWeatherAlert(
  condition: WeatherCondition
): DashboardData["weatherAlert"] {
  if (condition === "rainy" || condition === "stormy") {
    return {
      id: "wa-seasonal",
      type: condition === "stormy" ? "flood" : "rain",
      messageBn:
        "মৌসুমি বৃষ্টির সম্ভাবনা আছে। সেচ কমিয়ে রাখুন এবং ছত্রাকজনিত রোগের জন্য ফসল পর্যবেক্ষণ করুন।",
      messageEn:
        "Seasonal rain is likely. Reduce irrigation and watch crops for fungal disease.",
      severity: condition === "stormy" ? "danger" : "warning",
    };
  }
  return null;
}

function buildCropHealthTrend(
  reports: Snapshot["diseaseReports"]
): DashboardData["cropHealthTrend"] {
  const points: DashboardData["cropHealthTrend"] = [];

  for (let i = 6; i >= 0; i--) {
    const dayStart = new Date();
    dayStart.setDate(dayStart.getDate() - i);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(dayStart);
    dayEnd.setHours(23, 59, 59, 999);

    const dayReports = reports.filter((r) => {
      const t = r.detectedAt.getTime();
      return t >= dayStart.getTime() && t <= dayEnd.getTime();
    });

    let score = 82;
    if (dayReports.length > 0) {
      const avgConfidence =
        dayReports.reduce((s, r) => s + r.confidence, 0) / dayReports.length;
      const unhealthy = dayReports.filter((r) => !r.isHealthy).length;
      // Higher disease confidence + unhealthy detections lower the health score
      score = Math.max(
        55,
        Math.min(
          98,
          Math.round(92 - unhealthy * 8 - (avgConfidence / 100) * 12)
        )
      );
    } else {
      // Gentle baseline drift so chart isn't flat when no reports
      score = 78 + ((6 - i) % 3);
    }

    points.push({ date: daysAgoIso(i), score });
  }

  return points;
}

export function serializeDashboard(snapshot: Snapshot): DashboardData {
  const activeCrops = snapshot.farms.filter(
    (f) =>
      f.currentCropBn.trim() !== "—" &&
      f.currentCropBn.trim() !== "" &&
      f.currentCropEn.trim() !== "—"
  ).length;

  const weather = estimateWeather(
    snapshot.profile?.location ?? snapshot.farms[0]?.location
  );

  const farmerName =
    snapshot.profile?.fullName?.trim() ||
    snapshot.farms[0]?.name ||
    "কৃষক";

  return {
    farmerName,
    location: snapshot.profile?.location ?? snapshot.farms[0]?.location ?? null,
    avatarUrl: snapshot.profile?.avatarUrl ?? null,
    stats: {
      totalFarms: snapshot.farms.length,
      activeCrops,
      diseaseAlertsThisWeek: snapshot.diseaseThisWeek,
      todayWeather: weather,
      activeListings: snapshot.activeListings,
      pendingDeliveries: snapshot.pendingOrders,
      unpaidOrders: snapshot.unpaidOrders,
      cropPlans: snapshot.cropPlansCount,
    },
    recentDiseaseReports: snapshot.diseaseReports.slice(0, 5).map((r) => ({
      id: r.id,
      cropThumbnail: r.imageUrl,
      diseaseNameBn: r.diseaseNameBn,
      diseaseNameEn: r.diseaseNameEn,
      confidence: Math.round(r.confidence),
      detectedAt: r.detectedAt.toISOString(),
    })),
    weatherAlert: buildWeatherAlert(weather.condition),
    cropHealthTrend: buildCropHealthTrend(snapshot.diseaseReports),
    activity: [
      ...snapshot.recentOrders.map((o) => ({
        id: `order-${o.id}`,
        type: "order" as const,
        titleBn: o.productNameBn,
        titleEn: o.productNameEn,
        metaBn: `পেমেন্ট: ${o.paymentStatus} · ডেলিভারি: ${o.deliveryStatus}`,
        metaEn: `Payment: ${o.paymentStatus} · Delivery: ${o.deliveryStatus}`,
        href: "/delivery-payment",
        at: o.createdAt.toISOString(),
      })),
      ...snapshot.recentPlans.map((p) => ({
        id: `plan-${p.id}`,
        type: "plan" as const,
        titleBn: p.chosenCropBn,
        titleEn: p.chosenCropEn,
        metaBn: `ফসল পরিকল্পনা · আনুমানিক লাভ ৳${Math.round(p.estimatedProfit)}`,
        metaEn: `Crop plan · Est. profit ৳${Math.round(p.estimatedProfit)}`,
        href: "/crop-planning",
        at: p.createdAt.toISOString(),
      })),
      ...snapshot.farms.slice(0, 2).map((f) => ({
        id: `farm-${f.id}`,
        type: "farm" as const,
        titleBn: f.name,
        titleEn: f.name,
        metaBn: f.currentCropBn !== "—" ? `ফসল: ${f.currentCropBn}` : "খামার আপডেট",
        metaEn:
          f.currentCropEn !== "—" ? `Crop: ${f.currentCropEn}` : "Farm update",
        href: `/farms/${f.id}`,
        at: f.createdAt.toISOString(),
      })),
    ]
      .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
      .slice(0, 6),
  };
}
