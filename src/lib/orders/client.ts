import type {
  DeliveryMethod,
  DeliveryStatus,
  MarketplaceOrder,
  PaymentMethod,
  PaymentStatus,
} from "@/lib/orders/serialize";
import { isBackendConfigured } from "@/lib/platform-demo";

export async function fetchOrdersFromApi(): Promise<MarketplaceOrder[]> {
  if (!isBackendConfigured()) return [];

  const response = await fetch("/api/marketplace/orders", {
    credentials: "same-origin",
  });
  if (!response.ok) return [];

  const data = (await response.json()) as { orders?: MarketplaceOrder[] };
  return data.orders ?? [];
}

export async function updateOrderOnApi(
  id: string,
  payload: {
    paymentMethod?: PaymentMethod;
    paymentStatus?: PaymentStatus;
    paymentTxnId?: string | null;
    paymentNote?: string | null;
    deliveryStatus?: DeliveryStatus;
    deliveryMethod?: DeliveryMethod;
    deliveryAddress?: string | null;
    deliveryNote?: string | null;
    scheduledAt?: string | null;
  }
): Promise<MarketplaceOrder | null> {
  if (!isBackendConfigured()) return null;

  const response = await fetch(`/api/marketplace/orders/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "same-origin",
    body: JSON.stringify(payload),
  });

  if (!response.ok) return null;
  const data = (await response.json()) as { order?: MarketplaceOrder };
  return data.order ?? null;
}
