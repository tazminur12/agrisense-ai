/** IndexedDB queue for disease photos captured offline / on flaky network */

const DB_NAME = "agrisense-offline";
const DB_VERSION = 1;
const STORE = "diseaseUploads";

export type QueuedDiseaseStatus = "pending" | "syncing" | "failed";

export interface QueuedDiseaseUpload {
  id: string;
  createdAt: number;
  cropId: string;
  farmId: string;
  fileName: string;
  mimeType: string;
  size: number;
  blob: Blob;
  status: QueuedDiseaseStatus;
  lastError?: string;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) {
        const store = db.createObjectStore(STORE, { keyPath: "id" });
        store.createIndex("createdAt", "createdAt");
        store.createIndex("status", "status");
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("idb_open_failed"));
  });
}

function reqToPromise<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("idb_request_failed"));
  });
}

export function isProbablyOffline(): boolean {
  if (typeof navigator === "undefined") return false;
  return navigator.onLine === false;
}

export function isNetworkFailure(error: unknown): boolean {
  if (isProbablyOffline()) return true;
  if (error instanceof TypeError) return true;
  if (error instanceof DOMException && error.name === "NetworkError") return true;
  if (error instanceof Error) {
    const msg = error.message.toLowerCase();
    return (
      msg.includes("failed to fetch") ||
      msg.includes("network") ||
      msg.includes("load failed")
    );
  }
  return false;
}

export async function enqueueDiseaseUpload(input: {
  file: File | Blob;
  fileName?: string;
  cropId: string;
  farmId: string;
}): Promise<QueuedDiseaseUpload> {
  const item: QueuedDiseaseUpload = {
    id: `dq-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: Date.now(),
    cropId: input.cropId,
    farmId: input.farmId,
    fileName:
      input.fileName ||
      (input.file instanceof File ? input.file.name : `crop-${Date.now()}.jpg`),
    mimeType: input.file.type || "image/jpeg",
    size: input.file.size,
    blob: input.file,
    status: "pending",
  };

  const db = await openDb();
  try {
    await reqToPromise(db.transaction(STORE, "readwrite").objectStore(STORE).put(item));
  } finally {
    db.close();
  }

  await requestBackgroundSync();
  return item;
}

export async function listDiseaseUploads(): Promise<QueuedDiseaseUpload[]> {
  const db = await openDb();
  try {
    const rows = await reqToPromise(
      db.transaction(STORE, "readonly").objectStore(STORE).getAll()
    );
    return (rows as QueuedDiseaseUpload[]).sort((a, b) => a.createdAt - b.createdAt);
  } finally {
    db.close();
  }
}

export async function getDiseaseUpload(
  id: string
): Promise<QueuedDiseaseUpload | undefined> {
  const db = await openDb();
  try {
    return (await reqToPromise(
      db.transaction(STORE, "readonly").objectStore(STORE).get(id)
    )) as QueuedDiseaseUpload | undefined;
  } finally {
    db.close();
  }
}

export async function updateDiseaseUpload(
  id: string,
  patch: Partial<Pick<QueuedDiseaseUpload, "status" | "lastError">>
): Promise<void> {
  const db = await openDb();
  try {
    const tx = db.transaction(STORE, "readwrite");
    const store = tx.objectStore(STORE);
    const existing = (await reqToPromise(store.get(id))) as
      | QueuedDiseaseUpload
      | undefined;
    if (!existing) return;
    await reqToPromise(store.put({ ...existing, ...patch }));
  } finally {
    db.close();
  }
}

export async function removeDiseaseUpload(id: string): Promise<void> {
  const db = await openDb();
  try {
    await reqToPromise(db.transaction(STORE, "readwrite").objectStore(STORE).delete(id));
  } finally {
    db.close();
  }
}

export async function countPendingDiseaseUploads(): Promise<number> {
  const items = await listDiseaseUploads();
  return items.filter((item) => item.status === "pending" || item.status === "failed")
    .length;
}

export function queuedFileFromItem(item: QueuedDiseaseUpload): File {
  return new File([item.blob], item.fileName, {
    type: item.mimeType || "image/jpeg",
    lastModified: item.createdAt,
  });
}

export async function requestBackgroundSync(): Promise<void> {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
  try {
    const reg = await navigator.serviceWorker.ready;
    const syncManager = (
      reg as ServiceWorkerRegistration & {
        sync?: { register: (tag: string) => Promise<void> };
      }
    ).sync;
    if (syncManager) {
      await syncManager.register("agrisense-disease-sync");
    }
  } catch {
    // Background Sync is optional
  }
}
