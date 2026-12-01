import type { MarketPrice } from "@/components/marketplace/marketplace-data";

/** Schema-ready shape for future PriceAlert table / API */
export interface PriceAlert {
  id: string;
  marketPriceId: string;
  cropBn: string;
  cropEn: string;
  direction: "above" | "below";
  threshold: number;
  unitBn: string;
  unitEn: string;
  active: boolean;
  lastTriggeredAt: string | null;
  createdAt: string;
}

export interface TriggeredPriceAlert {
  alert: PriceAlert;
  price: MarketPrice;
  messageBn: string;
  messageEn: string;
}

const STORAGE_KEY = "agrisense-price-alerts";
const COOLDOWN_MS = 1000 * 60 * 60 * 6; // 6 hours between repeats

export function loadPriceAlerts(): PriceAlert[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as PriceAlert[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePriceAlerts(alerts: PriceAlert[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(alerts));
  } catch {
    // private mode / quota
  }
}

export function createPriceAlert(input: {
  marketPrice: MarketPrice;
  direction: "above" | "below";
  threshold: number;
}): PriceAlert {
  return {
    id: `pa-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    marketPriceId: input.marketPrice.id,
    cropBn: input.marketPrice.cropBn,
    cropEn: input.marketPrice.cropEn,
    direction: input.direction,
    threshold: input.threshold,
    unitBn: input.marketPrice.unitBn,
    unitEn: input.marketPrice.unitEn,
    active: true,
    lastTriggeredAt: null,
    createdAt: new Date().toISOString(),
  };
}

function isCrossed(alert: PriceAlert, price: number): boolean {
  if (alert.direction === "above") return price >= alert.threshold;
  return price <= alert.threshold;
}

function withinCooldown(alert: PriceAlert, now: number): boolean {
  if (!alert.lastTriggeredAt) return false;
  return now - new Date(alert.lastTriggeredAt).getTime() < COOLDOWN_MS;
}

export function buildAlertMessage(
  alert: PriceAlert,
  price: MarketPrice
): { messageBn: string; messageEn: string } {
  const directionBn = alert.direction === "above" ? "ছাড়িয়েছে" : "নেমেছে";
  const directionEn = alert.direction === "above" ? "rose above" : "fell to/below";
  return {
    messageBn: `${alert.cropBn} এর দাম ৳${price.pricePerUnit}/${alert.unitBn} — থ্রেশহোল্ড ৳${alert.threshold} ${directionBn}।`,
    messageEn: `${alert.cropEn} is ৳${price.pricePerUnit}/${alert.unitEn} — ${directionEn} your ৳${alert.threshold} alert.`,
  };
}

export function evaluatePriceAlerts(
  prices: MarketPrice[],
  alerts: PriceAlert[],
  now = Date.now()
): { triggered: TriggeredPriceAlert[]; nextAlerts: PriceAlert[] } {
  const priceMap = new Map(prices.map((p) => [p.id, p]));
  const triggered: TriggeredPriceAlert[] = [];

  const nextAlerts = alerts.map((alert) => {
    if (!alert.active) return alert;
    const price = priceMap.get(alert.marketPriceId);
    if (!price) return alert;
    if (!isCrossed(alert, price.pricePerUnit)) return alert;
    if (withinCooldown(alert, now)) return alert;

    const messages = buildAlertMessage(alert, price);
    const updated: PriceAlert = {
      ...alert,
      lastTriggeredAt: new Date(now).toISOString(),
    };
    triggered.push({
      alert: updated,
      price,
      messageBn: messages.messageBn,
      messageEn: messages.messageEn,
    });
    return updated;
  });

  return { triggered, nextAlerts };
}
