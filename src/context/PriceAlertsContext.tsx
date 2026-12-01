"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import type { MarketPrice } from "@/components/marketplace/marketplace-data";
import { useMarketplace } from "@/context/MarketplaceContext";
import { useLanguage } from "@/hooks/useLanguage";
import {
  createPriceAlert,
  evaluatePriceAlerts,
  loadPriceAlerts,
  savePriceAlerts,
  type PriceAlert,
} from "@/lib/marketplace/price-alerts";

type CreateInput = {
  marketPriceId: string;
  direction: "above" | "below";
  threshold: number;
};

type PriceAlertsContextValue = {
  ready: boolean;
  alerts: PriceAlert[];
  addAlert: (input: CreateInput) => PriceAlert | null;
  removeAlert: (id: string) => void;
  toggleAlert: (id: string, active: boolean) => void;
  checkAlertsNow: () => number;
};

const PriceAlertsContext = createContext<PriceAlertsContextValue | null>(null);

type NotifyHandler = (payload: {
  messageBn: string;
  messageEn: string;
}) => void;

let externalNotify: NotifyHandler | null = null;

/** Dashboard NotificationsProvider registers this to receive market pushes */
export function registerPriceAlertNotifier(handler: NotifyHandler | null) {
  externalNotify = handler;
}

export function PriceAlertsProvider({ children }: { children: ReactNode }) {
  const { marketPrices } = useMarketplace();
  const { lang, t } = useLanguage();
  const [alerts, setAlerts] = useState<PriceAlert[]>([]);
  const [ready, setReady] = useState(false);
  const pricesRef = useRef(marketPrices);
  pricesRef.current = marketPrices;

  useEffect(() => {
    setAlerts(loadPriceAlerts());
    setReady(true);
  }, []);

  const persist = useCallback((next: PriceAlert[]) => {
    setAlerts(next);
    savePriceAlerts(next);
  }, []);

  const fireTriggered = useCallback(
    (
      triggered: ReturnType<typeof evaluatePriceAlerts>["triggered"]
    ) => {
      for (const item of triggered) {
        const message = lang === "bn" ? item.messageBn : item.messageEn;
        toast.message(t("marketplace.priceAlertFiredTitle"), {
          description: message,
        });
        externalNotify?.({
          messageBn: item.messageBn,
          messageEn: item.messageEn,
        });
      }
    },
    [lang, t]
  );

  const runEvaluation = useCallback(
    (sourcePrices: MarketPrice[], sourceAlerts: PriceAlert[]) => {
      const { triggered, nextAlerts } = evaluatePriceAlerts(
        sourcePrices,
        sourceAlerts
      );
      if (triggered.length > 0) {
        persist(nextAlerts);
        fireTriggered(triggered);
      }
      return triggered.length;
    },
    [fireTriggered, persist]
  );

  useEffect(() => {
    if (!ready || alerts.length === 0) return;
    runEvaluation(marketPrices, alerts);
    // Only re-check when prices identity/content or alert count changes meaningfully
    // eslint-disable-next-line react-hooks/exhaustive-deps -- evaluate on price/alert updates
  }, [ready, marketPrices, alerts.length]);

  useEffect(() => {
    if (!ready) return;
    const id = window.setInterval(() => {
      runEvaluation(pricesRef.current, loadPriceAlerts());
    }, 60_000);
    return () => window.clearInterval(id);
  }, [ready, runEvaluation]);

  const addAlert = useCallback(
    (input: CreateInput) => {
      const marketPrice = pricesRef.current.find(
        (p) => p.id === input.marketPriceId
      );
      if (!marketPrice) return null;
      if (!(input.threshold > 0)) return null;

      const alert = createPriceAlert({
        marketPrice,
        direction: input.direction,
        threshold: input.threshold,
      });
      const next = [alert, ...alerts];
      persist(next);
      toast.success(t("marketplace.priceAlertCreated"));
      // Immediate check so “ধান ৳50 ছাড়ালে” fires if already above
      window.setTimeout(() => {
        runEvaluation(pricesRef.current, next);
      }, 0);
      return alert;
    },
    [alerts, persist, runEvaluation, t]
  );

  const removeAlert = useCallback(
    (id: string) => {
      persist(alerts.filter((a) => a.id !== id));
      toast.success(t("marketplace.priceAlertRemoved"));
    },
    [alerts, persist, t]
  );

  const toggleAlert = useCallback(
    (id: string, active: boolean) => {
      persist(
        alerts.map((a) => (a.id === id ? { ...a, active, lastTriggeredAt: active ? null : a.lastTriggeredAt } : a))
      );
    },
    [alerts, persist]
  );

  const checkAlertsNow = useCallback(() => {
    const current = loadPriceAlerts();
    return runEvaluation(pricesRef.current, current);
  }, [runEvaluation]);

  const value = useMemo(
    () => ({
      ready,
      alerts,
      addAlert,
      removeAlert,
      toggleAlert,
      checkAlertsNow,
    }),
    [ready, alerts, addAlert, removeAlert, toggleAlert, checkAlertsNow]
  );

  return (
    <PriceAlertsContext.Provider value={value}>
      {children}
    </PriceAlertsContext.Provider>
  );
}

export function usePriceAlerts() {
  const ctx = useContext(PriceAlertsContext);
  if (!ctx) {
    throw new Error("usePriceAlerts must be used within PriceAlertsProvider");
  }
  return ctx;
}
