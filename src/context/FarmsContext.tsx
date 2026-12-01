"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  initialFarms,
  createEmptyFarm,
  type CropStage,
  type Farm,
} from "@/components/farms/farms-data";
import { enrichFarmWithGeo } from "@/lib/geo/farm-geo";
import type {
  ExpenseFormValues,
  FarmFormValues,
  HarvestFormValues,
  InventoryFormValues,
  WorkerFormValues,
} from "@/lib/farm-schemas";
import {
  addExpenseOnApi,
  addHarvestOnApi,
  addInventoryOnApi,
  addJournalOnApi,
  addWorkerOnApi,
  createFarmOnApi,
  deleteJournalOnApi,
  fetchFarmsFromApi,
  setWorkerAttendanceOnApi,
  updateFarmOnApi,
  updateJournalOnApi,
  uploadJournalImageOnApi,
} from "@/lib/farms/client";
import { isBackendConfigured } from "@/lib/platform-demo";

interface FarmsContextValue {
  farms: Farm[];
  loading: boolean;
  usingApi: boolean;
  getFarm: (id: string) => Farm | undefined;
  refreshFarms: () => Promise<void>;
  addFarm: (data: FarmFormValues) => Promise<Farm | null>;
  updateFarmMeta: (id: string, data: FarmFormValues) => Promise<boolean>;
  addExpense: (farmId: string, data: ExpenseFormValues) => Promise<boolean>;
  addWorker: (farmId: string, data: WorkerFormValues) => Promise<boolean>;
  setWorkerAttendance: (
    farmId: string,
    workerId: string,
    present: boolean
  ) => Promise<boolean>;
  addHarvest: (farmId: string, data: HarvestFormValues) => Promise<boolean>;
  addInventoryItem: (
    farmId: string,
    data: InventoryFormValues
  ) => Promise<boolean>;
  addJournalEntry: (
    farmId: string,
    data: {
      imageFile?: File;
      imageUrl: string;
      caption: string;
      cropStage: CropStage;
    }
  ) => Promise<boolean>;
  updateJournalEntry: (
    farmId: string,
    entryId: string,
    updates: { caption: string; cropStage: CropStage }
  ) => Promise<boolean>;
  deleteJournalEntry: (farmId: string, entryId: string) => Promise<boolean>;
}

const FarmsContext = createContext<FarmsContextValue | null>(null);

function replaceFarmInList(farms: Farm[], farm: Farm): Farm[] {
  const index = farms.findIndex((item) => item.id === farm.id);
  if (index === -1) return [...farms, farm];
  return farms.map((item) => (item.id === farm.id ? farm : item));
}

export function FarmsProvider({ children }: { children: ReactNode }) {
  const usingApi = isBackendConfigured();
  const [farms, setFarms] = useState<Farm[]>(usingApi ? [] : initialFarms);
  const [loading, setLoading] = useState(usingApi);

  const refreshFarms = useCallback(async () => {
    if (!usingApi) return;
    setLoading(true);
    try {
      const data = await fetchFarmsFromApi();
      setFarms(data);
    } finally {
      setLoading(false);
    }
  }, [usingApi]);

  useEffect(() => {
    void refreshFarms();
  }, [refreshFarms]);

  const applyFarm = useCallback((farm: Farm | null) => {
    if (!farm) return false;
    setFarms((prev) => replaceFarmInList(prev, farm));
    return true;
  }, []);

  const getFarm = useCallback(
    (id: string) => farms.find((f) => f.id === id),
    [farms]
  );

  const addFarm = useCallback(
    async (data: FarmFormValues) => {
      if (usingApi) {
        const farm = await createFarmOnApi(data);
        if (farm) {
          setFarms((prev) => [farm, ...prev]);
          return farm;
        }
        return null;
      }

      const farm = enrichFarmWithGeo(createEmptyFarm(data));
      setFarms((prev) => [...prev, farm]);
      return farm;
    },
    [usingApi]
  );

  const updateFarmMeta = useCallback(
    async (id: string, data: FarmFormValues) => {
      if (usingApi) {
        return applyFarm(await updateFarmOnApi(id, data));
      }

      setFarms((prev) =>
        prev.map((farm) =>
          farm.id === id
            ? enrichFarmWithGeo({ ...farm, ...data, lat: undefined, lng: undefined, districtCode: undefined })
            : farm
        )
      );
      return true;
    },
    [applyFarm, usingApi]
  );

  const addExpense = useCallback(
    async (farmId: string, data: ExpenseFormValues) => {
      if (usingApi) {
        return applyFarm(await addExpenseOnApi(farmId, data));
      }

      setFarms((prev) =>
        prev.map((farm) =>
          farm.id === farmId
            ? {
                ...farm,
                expenses: [
                  {
                    id: `exp-${Date.now()}`,
                    ...data,
                    note: data.note ?? "",
                  },
                  ...farm.expenses,
                ],
              }
            : farm
        )
      );
      return true;
    },
    [applyFarm, usingApi]
  );

  const addWorker = useCallback(
    async (farmId: string, data: WorkerFormValues) => {
      if (usingApi) {
        return applyFarm(await addWorkerOnApi(farmId, data));
      }

      setFarms((prev) =>
        prev.map((farm) =>
          farm.id === farmId
            ? {
                ...farm,
                workers: [
                  ...farm.workers,
                  { id: `w-${Date.now()}`, ...data, presentToday: false },
                ],
              }
            : farm
        )
      );
      return true;
    },
    [applyFarm, usingApi]
  );

  const setWorkerAttendance = useCallback(
    async (farmId: string, workerId: string, present: boolean) => {
      if (usingApi) {
        return applyFarm(
          await setWorkerAttendanceOnApi(farmId, workerId, present)
        );
      }

      setFarms((prev) =>
        prev.map((farm) =>
          farm.id === farmId
            ? {
                ...farm,
                workers: farm.workers.map((worker) =>
                  worker.id === workerId
                    ? { ...worker, presentToday: present }
                    : worker
                ),
              }
            : farm
        )
      );
      return true;
    },
    [applyFarm, usingApi]
  );

  const addHarvest = useCallback(
    async (farmId: string, data: HarvestFormValues) => {
      if (usingApi) {
        return applyFarm(await addHarvestOnApi(farmId, data));
      }

      setFarms((prev) =>
        prev.map((farm) =>
          farm.id === farmId
            ? {
                ...farm,
                harvests: [{ id: `h-${Date.now()}`, ...data }, ...farm.harvests],
                currentCropBn: data.cropBn,
                currentCropEn: data.cropEn,
              }
            : farm
        )
      );
      return true;
    },
    [applyFarm, usingApi]
  );

  const addInventoryItem = useCallback(
    async (farmId: string, data: InventoryFormValues) => {
      if (usingApi) {
        return applyFarm(await addInventoryOnApi(farmId, data));
      }

      setFarms((prev) =>
        prev.map((farm) =>
          farm.id === farmId
            ? {
                ...farm,
                inventory: [
                  ...farm.inventory,
                  { id: `inv-${Date.now()}`, ...data },
                ],
              }
            : farm
        )
      );
      return true;
    },
    [applyFarm, usingApi]
  );

  const addJournalEntry = useCallback(
    async (
      farmId: string,
      data: {
        imageFile?: File;
        imageUrl: string;
        caption: string;
        cropStage: CropStage;
      }
    ) => {
      if (usingApi) {
        let imageUrl = data.imageUrl;
        if (data.imageFile) {
          const uploaded = await uploadJournalImageOnApi(farmId, data.imageFile);
          if (!uploaded) return false;
          imageUrl = uploaded;
        } else if (imageUrl.startsWith("blob:")) {
          return false;
        }

        return applyFarm(
          await addJournalOnApi(farmId, {
            imageUrl,
            caption: data.caption,
            cropStage: data.cropStage,
            date: new Date().toISOString().split("T")[0]!,
          })
        );
      }

      setFarms((prev) =>
        prev.map((farm) =>
          farm.id === farmId
            ? {
                ...farm,
                journalEntries: [
                  {
                    id: `je-${Date.now()}`,
                    farmId,
                    imageUrl: data.imageUrl,
                    caption: data.caption,
                    cropStage: data.cropStage,
                    date: new Date().toISOString().split("T")[0]!,
                  },
                  ...farm.journalEntries,
                ],
              }
            : farm
        )
      );
      return true;
    },
    [applyFarm, usingApi]
  );

  const updateJournalEntry = useCallback(
    async (
      farmId: string,
      entryId: string,
      updates: { caption: string; cropStage: CropStage }
    ) => {
      if (usingApi) {
        return applyFarm(await updateJournalOnApi(farmId, entryId, updates));
      }

      setFarms((prev) =>
        prev.map((farm) =>
          farm.id === farmId
            ? {
                ...farm,
                journalEntries: farm.journalEntries.map((entry) =>
                  entry.id === entryId ? { ...entry, ...updates } : entry
                ),
              }
            : farm
        )
      );
      return true;
    },
    [applyFarm, usingApi]
  );

  const deleteJournalEntry = useCallback(
    async (farmId: string, entryId: string) => {
      if (usingApi) {
        return applyFarm(await deleteJournalOnApi(farmId, entryId));
      }

      setFarms((prev) =>
        prev.map((farm) =>
          farm.id === farmId
            ? {
                ...farm,
                journalEntries: farm.journalEntries.filter(
                  (entry) => entry.id !== entryId
                ),
              }
            : farm
        )
      );
      return true;
    },
    [applyFarm, usingApi]
  );

  const value = useMemo(
    () => ({
      farms,
      loading,
      usingApi,
      getFarm,
      refreshFarms,
      addFarm,
      updateFarmMeta,
      addExpense,
      addWorker,
      setWorkerAttendance,
      addHarvest,
      addInventoryItem,
      addJournalEntry,
      updateJournalEntry,
      deleteJournalEntry,
    }),
    [
      farms,
      loading,
      usingApi,
      getFarm,
      refreshFarms,
      addFarm,
      updateFarmMeta,
      addExpense,
      addWorker,
      setWorkerAttendance,
      addHarvest,
      addInventoryItem,
      addJournalEntry,
      updateJournalEntry,
      deleteJournalEntry,
    ]
  );

  return (
    <FarmsContext.Provider value={value}>{children}</FarmsContext.Provider>
  );
}

export function useFarms() {
  const ctx = useContext(FarmsContext);
  if (!ctx) throw new Error("useFarms must be used within FarmsProvider");
  return ctx;
}
