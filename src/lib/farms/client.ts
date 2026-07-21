import type { Farm } from "@/components/farms/farms-data";
import type {
  ExpenseFormValues,
  FarmFormValues,
  HarvestFormValues,
  InventoryFormValues,
  WorkerFormValues,
} from "@/lib/farm-schemas";
import type { CropStage } from "@/components/farms/farms-data";
import { isSupabaseConfigured } from "@/lib/platform-demo";

async function parseFarmResponse(response: Response): Promise<Farm | null> {
  if (!response.ok) return null;
  const data = (await response.json()) as { farm?: Farm };
  return data.farm ?? null;
}

export async function fetchFarmsFromApi(): Promise<Farm[]> {
  if (!isSupabaseConfigured()) return [];

  const response = await fetch("/api/farms", { credentials: "same-origin" });
  if (!response.ok) return [];

  const data = (await response.json()) as { farms?: Farm[] };
  return data.farms ?? [];
}

export async function createFarmOnApi(values: FarmFormValues): Promise<Farm | null> {
  const response = await fetch("/api/farms", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
    credentials: "same-origin",
  });
  return parseFarmResponse(response);
}

export async function updateFarmOnApi(
  farmId: string,
  values: FarmFormValues
): Promise<Farm | null> {
  const response = await fetch(`/api/farms/${farmId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
    credentials: "same-origin",
  });
  return parseFarmResponse(response);
}

export async function addExpenseOnApi(
  farmId: string,
  values: ExpenseFormValues
): Promise<Farm | null> {
  const response = await fetch(`/api/farms/${farmId}/expenses`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
    credentials: "same-origin",
  });
  return parseFarmResponse(response);
}

export async function addWorkerOnApi(
  farmId: string,
  values: WorkerFormValues
): Promise<Farm | null> {
  const response = await fetch(`/api/farms/${farmId}/workers`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
    credentials: "same-origin",
  });
  return parseFarmResponse(response);
}

export async function setWorkerAttendanceOnApi(
  farmId: string,
  workerId: string,
  presentToday: boolean
): Promise<Farm | null> {
  const response = await fetch(`/api/farms/${farmId}/workers/${workerId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ presentToday }),
    credentials: "same-origin",
  });
  return parseFarmResponse(response);
}

export async function addHarvestOnApi(
  farmId: string,
  values: HarvestFormValues
): Promise<Farm | null> {
  const response = await fetch(`/api/farms/${farmId}/harvests`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
    credentials: "same-origin",
  });
  return parseFarmResponse(response);
}

export async function addInventoryOnApi(
  farmId: string,
  values: InventoryFormValues
): Promise<Farm | null> {
  const response = await fetch(`/api/farms/${farmId}/inventory`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
    credentials: "same-origin",
  });
  return parseFarmResponse(response);
}

export async function uploadJournalImageOnApi(
  farmId: string,
  file: File
): Promise<string | null> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`/api/farms/${farmId}/journal/upload`, {
    method: "POST",
    body: formData,
    credentials: "same-origin",
  });

  if (!response.ok) return null;
  const data = (await response.json()) as { imageUrl?: string };
  return data.imageUrl ?? null;
}

export async function addJournalOnApi(
  farmId: string,
  values: {
    imageUrl: string;
    caption: string;
    cropStage: CropStage;
    date: string;
  }
): Promise<Farm | null> {
  const response = await fetch(`/api/farms/${farmId}/journal`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
    credentials: "same-origin",
  });
  return parseFarmResponse(response);
}

export async function updateJournalOnApi(
  farmId: string,
  entryId: string,
  values: { caption: string; cropStage: CropStage }
): Promise<Farm | null> {
  const response = await fetch(`/api/farms/${farmId}/journal/${entryId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
    credentials: "same-origin",
  });
  return parseFarmResponse(response);
}

export async function deleteJournalOnApi(
  farmId: string,
  entryId: string
): Promise<Farm | null> {
  const response = await fetch(`/api/farms/${farmId}/journal/${entryId}`, {
    method: "DELETE",
    credentials: "same-origin",
  });
  return parseFarmResponse(response);
}
