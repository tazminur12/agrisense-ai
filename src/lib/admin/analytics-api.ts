import type {
  AdminAiAnalytics,
  AdminBillingAnalytics,
  AdminOverviewAnalytics,
} from "@/lib/db/admin-analytics";

async function parseJson<T>(response: Response): Promise<T> {
  return (await response.json()) as T;
}

export async function fetchAdminOverviewAnalytics(): Promise<AdminOverviewAnalytics> {
  const response = await fetch("/api/admin/analytics", {
    credentials: "same-origin",
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error("failed_to_load_analytics");
  }
  return parseJson<AdminOverviewAnalytics>(response);
}

export async function fetchAdminAiAnalytics(
  days = 14
): Promise<AdminAiAnalytics> {
  const response = await fetch(`/api/admin/analytics/ai?days=${days}`, {
    credentials: "same-origin",
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error("failed_to_load_ai_analytics");
  }
  return parseJson<AdminAiAnalytics>(response);
}

export async function fetchAdminBillingAnalytics(
  days = 30
): Promise<AdminBillingAnalytics> {
  const response = await fetch(`/api/admin/analytics/billing?days=${days}`, {
    credentials: "same-origin",
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error("failed_to_load_billing_analytics");
  }
  return parseJson<AdminBillingAnalytics>(response);
}
