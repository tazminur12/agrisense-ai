"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  initialFarms,
  createEmptyFarm,
  type Farm,
} from "@/components/farms/farms-data";

interface FarmsContextValue {
  farms: Farm[];
  getFarm: (id: string) => Farm | undefined;
  addFarm: (data: Parameters<typeof createEmptyFarm>[0]) => Farm;
  updateFarm: (id: string, updater: (farm: Farm) => Farm) => void;
}

const FarmsContext = createContext<FarmsContextValue | null>(null);

export function FarmsProvider({ children }: { children: ReactNode }) {
  const [farms, setFarms] = useState<Farm[]>(initialFarms);

  const getFarm = useCallback(
    (id: string) => farms.find((f) => f.id === id),
    [farms]
  );

  const addFarm = useCallback((data: Parameters<typeof createEmptyFarm>[0]) => {
    const farm = createEmptyFarm(data);
    setFarms((prev) => [...prev, farm]);
    return farm;
  }, []);

  const updateFarm = useCallback((id: string, updater: (farm: Farm) => Farm) => {
    setFarms((prev) => prev.map((f) => (f.id === id ? updater(f) : f)));
  }, []);

  const value = useMemo(
    () => ({ farms, getFarm, addFarm, updateFarm }),
    [farms, getFarm, addFarm, updateFarm]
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
