import type { Farm } from "@/components/farms/farms-data";
import { isCurrentMonth } from "@/components/farms/farm-utils";

export interface FarmDashboardStats {
  monthExpense: number;
  seasonExpense: number;
  activeWorkers: number;
  presentToday: number;
  harvestCount: number;
  lowStockCount: number;
  inventoryCount: number;
  alertCount: number;
}

export function getFarmDashboardStats(farm: Farm): FarmDashboardStats {
  const monthExpense = farm.expenses
    .filter((e) => isCurrentMonth(e.date))
    .reduce((sum, e) => sum + e.amount, 0);

  const seasonExpense = farm.expenses.reduce((sum, e) => sum + e.amount, 0);

  const activeWorkers = farm.workers.filter((w) => w.status === "active").length;
  const presentToday = farm.workers.filter((w) => w.presentToday).length;

  const lowStockCount = farm.inventory.filter(
    (i) => i.quantity <= i.lowStockThreshold
  ).length;

  return {
    monthExpense,
    seasonExpense,
    activeWorkers,
    presentToday,
    harvestCount: farm.harvests.length,
    lowStockCount,
    inventoryCount: farm.inventory.length,
    alertCount: farm.diseaseReports.length + farm.weatherAlerts.length,
  };
}

export type FarmActivityType =
  | "expense"
  | "worker"
  | "harvest"
  | "inventory"
  | "disease"
  | "weather";

export interface FarmActivityItem {
  id: string;
  type: FarmActivityType;
  date: string;
  titleBn: string;
  titleEn: string;
  metaBn?: string;
  metaEn?: string;
}

export function getRecentFarmActivity(
  farm: Farm,
  limit = 6
): FarmActivityItem[] {
  const items: FarmActivityItem[] = [];

  farm.expenses.forEach((e) => {
    items.push({
      id: `act-exp-${e.id}`,
      type: "expense",
      date: e.date,
      titleBn: `খরচ: ৳${e.amount}`,
      titleEn: `Expense: ৳${e.amount}`,
      metaBn: e.note || undefined,
      metaEn: e.note || undefined,
    });
  });

  farm.harvests.forEach((h) => {
    items.push({
      id: `act-h-${h.id}`,
      type: "harvest",
      date: h.date,
      titleBn: `ফসল কাটা: ${h.cropBn}`,
      titleEn: `Harvest: ${h.cropEn}`,
      metaBn: `${h.quantity} ${h.unit}`,
      metaEn: `${h.quantity} ${h.unit}`,
    });
  });

  farm.workers.forEach((w) => {
    items.push({
      id: `act-w-${w.id}`,
      type: "worker",
      date: new Date().toISOString().split("T")[0],
      titleBn: `কর্মী: ${w.name}`,
      titleEn: `Worker: ${w.name}`,
      metaBn: w.roleBn,
      metaEn: w.roleEn,
    });
  });

  farm.inventory
    .filter((i) => i.quantity <= i.lowStockThreshold)
    .forEach((i) => {
      items.push({
        id: `act-inv-${i.id}`,
        type: "inventory",
        date: new Date().toISOString().split("T")[0],
        titleBn: `কম স্টক: ${i.nameBn}`,
        titleEn: `Low stock: ${i.nameEn}`,
      });
    });

  farm.diseaseReports.forEach((d) => {
    items.push({
      id: `act-dr-${d.id}`,
      type: "disease",
      date: d.date,
      titleBn: d.diseaseBn,
      titleEn: d.diseaseEn,
      metaBn: `${d.confidence}%`,
      metaEn: `${d.confidence}%`,
    });
  });

  farm.weatherAlerts.forEach((a) => {
    items.push({
      id: `act-wa-${a.id}`,
      type: "weather",
      date: a.date,
      titleBn: a.messageBn,
      titleEn: a.messageEn,
    });
  });

  return items
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
}
