import { analyzeDiseaseImage } from "@/lib/disease/analyze";
import {
  listDiseaseUploads,
  queuedFileFromItem,
  removeDiseaseUpload,
  updateDiseaseUpload,
  type QueuedDiseaseUpload,
} from "@/lib/offline/upload-queue";

export type DiseaseQueueSyncResult = {
  synced: string[];
  failed: Array<{ id: string; error: string }>;
};

/**
 * Process pending/failed offline disease uploads when the network returns.
 * Analysis runs first; callers can persist reports separately if needed.
 */
export async function syncDiseaseUploadQueue(options?: {
  onItemStart?: (item: QueuedDiseaseUpload) => void;
  onItemSuccess?: (item: QueuedDiseaseUpload) => void;
  onItemError?: (item: QueuedDiseaseUpload, error: unknown) => void;
}): Promise<DiseaseQueueSyncResult> {
  const result: DiseaseQueueSyncResult = { synced: [], failed: [] };
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    return result;
  }

  const items = await listDiseaseUploads();
  const pending = items.filter(
    (item) => item.status === "pending" || item.status === "failed"
  );

  for (const item of pending) {
    options?.onItemStart?.(item);
    await updateDiseaseUpload(item.id, { status: "syncing", lastError: undefined });

    try {
      const file = queuedFileFromItem(item);
      await analyzeDiseaseImage(file, item.cropId);
      await removeDiseaseUpload(item.id);
      result.synced.push(item.id);
      options?.onItemSuccess?.(item);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "sync_failed";
      await updateDiseaseUpload(item.id, {
        status: "failed",
        lastError: message,
      });
      result.failed.push({ id: item.id, error: message });
      options?.onItemError?.(item, error);
    }
  }

  return result;
}
