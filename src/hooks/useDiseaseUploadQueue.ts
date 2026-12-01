"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { useLanguage } from "@/hooks/useLanguage";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { syncDiseaseUploadQueue } from "@/lib/offline/sync-disease-queue";
import {
  enqueueDiseaseUpload,
  listDiseaseUploads,
  removeDiseaseUpload,
  type QueuedDiseaseUpload,
} from "@/lib/offline/upload-queue";

export function useDiseaseUploadQueue() {
  const { t } = useLanguage();
  const online = useOnlineStatus();
  const [items, setItems] = useState<QueuedDiseaseUpload[]>([]);
  const [syncing, setSyncing] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);

  const refresh = useCallback(async () => {
    try {
      const rows = await listDiseaseUploads();
      setItems(rows);
      setPendingCount(
        rows.filter((r) => r.status === "pending" || r.status === "failed").length
      );
    } catch {
      // IndexedDB unavailable (private mode, etc.)
    }
  }, []);

  const queueForLater = useCallback(
    async (input: {
      file: File;
      cropId: string;
      farmId: string;
    }) => {
      const item = await enqueueDiseaseUpload(input);
      await refresh();
      toast.success(t("offline.queuedToast"));
      return item;
    },
    [refresh, t]
  );

  const syncNow = useCallback(async () => {
    if (syncing || !navigator.onLine) return;
    setSyncing(true);
    try {
      const result = await syncDiseaseUploadQueue();
      await refresh();
      if (result.synced.length > 0) {
        toast.success(
          t("offline.syncedToast").replace(
            "{count}",
            String(result.synced.length)
          )
        );
      }
      if (result.failed.length > 0 && result.synced.length === 0) {
        toast.error(t("offline.syncFailedToast"));
      }
      return result;
    } finally {
      setSyncing(false);
      await refresh();
    }
  }, [refresh, syncing, t]);

  const removeItem = useCallback(
    async (id: string) => {
      await removeDiseaseUpload(id);
      await refresh();
    },
    [refresh]
  );

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    if (!online) return;
    void syncNow();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- auto-sync when connection returns
  }, [online]);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    const onMessage = (event: MessageEvent) => {
      if (event.data?.type === "AGRISENSE_SYNC_QUEUE") {
        void syncNow();
      }
    };

    navigator.serviceWorker.addEventListener("message", onMessage);
    return () => {
      navigator.serviceWorker.removeEventListener("message", onMessage);
    };
  }, [syncNow]);

  useEffect(() => {
    setPendingCount(
      items.filter((r) => r.status === "pending" || r.status === "failed").length
    );
  }, [items]);

  return {
    online,
    items,
    pendingCount,
    syncing,
    refresh,
    queueForLater,
    syncNow,
    removeItem,
  };
}
