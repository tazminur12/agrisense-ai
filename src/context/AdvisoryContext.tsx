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
  advisoryThreads as seedThreads,
  isAdvisoryActive,
  type AdvisoryCategory,
  type AdvisoryMessage,
  type AdvisoryMessageKind,
  type AdvisoryPriority,
  type AdvisorySource,
  type AdvisoryStatus,
  type AdvisoryThread,
} from "@/components/officer/officer-data";

export type AdvisoryViewer = "officer" | "farmer";

type SendMessageInput = {
  threadId: string;
  from: "farmer" | "officer";
  text: string;
  kind?: AdvisoryMessageKind;
  imageUrl?: string;
};

type CreateThreadInput = {
  subjectBn: string;
  subjectEn: string;
  category: AdvisoryCategory;
  priority?: AdvisoryPriority;
  source?: AdvisorySource;
  body: string;
  farmId?: string;
  farmNameBn?: string;
  farmNameEn?: string;
  imageUrl?: string;
};

interface AdvisoryContextValue {
  threads: AdvisoryThread[];
  getThread: (id: string) => AdvisoryThread | undefined;
  sendMessage: (input: SendMessageInput) => boolean;
  setStatus: (threadId: string, status: AdvisoryStatus) => boolean;
  reopenThread: (threadId: string) => boolean;
  requestFollowUp: (threadId: string, days?: number) => boolean;
  markRead: (threadId: string, viewer: AdvisoryViewer) => void;
  rateOutcome: (threadId: string, rating: number) => boolean;
  createThread: (input: CreateThreadInput) => AdvisoryThread | null;
  activeCount: number;
  farmerUnreadCount: number;
  officerUnreadCount: number;
}

const AdvisoryContext = createContext<AdvisoryContextValue | null>(null);

const DEMO_FARMER = {
  farmerId: "farmer-demo",
  farmerNameBn: "আপনি",
  farmerNameEn: "You",
  farmId: "farm-1",
  farmNameBn: "উত্তর মাঠ",
  farmNameEn: "North Field",
};

const DEMO_OFFICER = {
  officerId: "officer-demo",
  officerNameBn: "কৃষি অফিসার করিম",
  officerNameEn: "Officer Karim",
};

function nextStatusAfterMessage(
  from: "farmer" | "officer",
  current: AdvisoryStatus
): AdvisoryStatus {
  if (current === "resolved") {
    return from === "farmer" ? "awaiting_officer" : "awaiting_farmer";
  }
  return from === "farmer" ? "awaiting_officer" : "awaiting_farmer";
}

export function AdvisoryProvider({ children }: { children: ReactNode }) {
  const [threads, setThreads] = useState<AdvisoryThread[]>(seedThreads);

  const getThread = useCallback(
    (id: string) => threads.find((th) => th.id === id),
    [threads]
  );

  const patchThread = useCallback((id: string, patch: Partial<AdvisoryThread>) => {
    setThreads((prev) =>
      prev.map((th) => (th.id === id ? { ...th, ...patch } : th))
    );
  }, []);

  const sendMessage = useCallback((input: SendMessageInput) => {
    const text = input.text.trim();
    if (!text && !input.imageUrl) return false;

    setThreads((prev) =>
      prev.map((th) => {
        if (th.id !== input.threadId) return th;
        const msg: AdvisoryMessage = {
          id: `m-${Date.now()}`,
          from: input.from,
          kind: input.kind ?? (input.from === "officer" ? "advice" : "text"),
          textBn: text,
          textEn: text,
          at: new Date().toISOString(),
          imageUrl: input.imageUrl,
        };
        const status = nextStatusAfterMessage(input.from, th.status);
        return {
          ...th,
          messages: [...th.messages, msg],
          status,
          updatedAt: msg.at,
          unreadByOfficer: input.from === "farmer",
          unreadByFarmer: input.from === "officer",
          outcomeRating: status === "resolved" ? th.outcomeRating : null,
        };
      })
    );
    return true;
  }, []);

  const setStatus = useCallback((threadId: string, status: AdvisoryStatus) => {
    const now = new Date().toISOString();
    setThreads((prev) =>
      prev.map((th) =>
        th.id === threadId
          ? {
              ...th,
              status,
              updatedAt: now,
              followUpAt: status === "resolved" ? null : th.followUpAt,
            }
          : th
      )
    );
    return true;
  }, []);

  const reopenThread = useCallback(
    (threadId: string) => setStatus(threadId, "awaiting_officer"),
    [setStatus]
  );

  const requestFollowUp = useCallback((threadId: string, days = 2) => {
    const due = new Date();
    due.setDate(due.getDate() + days);
    const at = new Date().toISOString();
    setThreads((prev) =>
      prev.map((th) => {
        if (th.id !== threadId) return th;
        const followMsg: AdvisoryMessage = {
          id: `m-fu-${Date.now()}`,
          from: "officer",
          kind: "follow_up",
          textBn: `${days} দিন পর ফলাফল/ছবি পাঠাবেন? প্রয়োজনে পরবর্তী পদক্ষেপ বলব।`,
          textEn: `Please send results/photos in ${days} days so we can plan the next step.`,
          at,
        };
        return {
          ...th,
          followUpAt: due.toISOString(),
          updatedAt: at,
          status: "awaiting_farmer",
          unreadByFarmer: true,
          unreadByOfficer: false,
          messages: [...th.messages, followMsg],
        };
      })
    );
    return true;
  }, []);

  const markRead = useCallback((threadId: string, viewer: AdvisoryViewer) => {
    patchThread(
      threadId,
      viewer === "officer"
        ? { unreadByOfficer: false }
        : { unreadByFarmer: false }
    );
  }, [patchThread]);

  const rateOutcome = useCallback((threadId: string, rating: number) => {
    const clamped = Math.min(5, Math.max(1, Math.round(rating)));
    const at = new Date().toISOString();
    setThreads((prev) =>
      prev.map((th) => {
        if (th.id !== threadId) return th;
        const outcomeMsg: AdvisoryMessage = {
          id: `m-out-${Date.now()}`,
          from: "farmer",
          kind: "outcome",
          textBn: `পরামর্শ সহায়ক হয়েছে — রেটিং ${clamped}/৫`,
          textEn: `Advice was helpful — rating ${clamped}/5`,
          at,
        };
        return {
          ...th,
          outcomeRating: clamped,
          status: "resolved",
          updatedAt: at,
          followUpAt: null,
          unreadByOfficer: true,
          unreadByFarmer: false,
          messages: [...th.messages, outcomeMsg],
        };
      })
    );
    return true;
  }, []);

  const createThread = useCallback((input: CreateThreadInput) => {
    const body = input.body.trim();
    if (!body || !input.subjectBn.trim()) return null;
    const now = new Date().toISOString();
    const thread: AdvisoryThread = {
      id: `adv-${Date.now()}`,
      farmerId: DEMO_FARMER.farmerId,
      farmId: input.farmId ?? DEMO_FARMER.farmId,
      officerId: DEMO_OFFICER.officerId,
      officerNameBn: DEMO_OFFICER.officerNameBn,
      officerNameEn: DEMO_OFFICER.officerNameEn,
      farmerNameBn: DEMO_FARMER.farmerNameBn,
      farmerNameEn: DEMO_FARMER.farmerNameEn,
      farmNameBn: input.farmNameBn ?? DEMO_FARMER.farmNameBn,
      farmNameEn: input.farmNameEn ?? DEMO_FARMER.farmNameEn,
      subjectBn: input.subjectBn.trim(),
      subjectEn: (input.subjectEn || input.subjectBn).trim(),
      category: input.category,
      source: input.source ?? "farmer",
      priority: input.priority ?? "normal",
      status: "awaiting_officer",
      createdAt: now,
      updatedAt: now,
      followUpAt: null,
      unreadByOfficer: true,
      unreadByFarmer: false,
      messages: [
        {
          id: `m-${Date.now()}`,
          from: "farmer",
          kind: "text",
          textBn: body,
          textEn: body,
          at: now,
          imageUrl: input.imageUrl,
        },
      ],
    };
    setThreads((prev) => [thread, ...prev]);
    return thread;
  }, []);

  const activeCount = useMemo(
    () => threads.filter((th) => isAdvisoryActive(th.status)).length,
    [threads]
  );
  const farmerUnreadCount = useMemo(
    () => threads.filter((th) => th.unreadByFarmer).length,
    [threads]
  );
  const officerUnreadCount = useMemo(
    () => threads.filter((th) => th.unreadByOfficer).length,
    [threads]
  );

  const value = useMemo<AdvisoryContextValue>(
    () => ({
      threads,
      getThread,
      sendMessage,
      setStatus,
      reopenThread,
      requestFollowUp,
      markRead,
      rateOutcome,
      createThread,
      activeCount,
      farmerUnreadCount,
      officerUnreadCount,
    }),
    [
      threads,
      getThread,
      sendMessage,
      setStatus,
      reopenThread,
      requestFollowUp,
      markRead,
      rateOutcome,
      createThread,
      activeCount,
      farmerUnreadCount,
      officerUnreadCount,
    ]
  );

  return (
    <AdvisoryContext.Provider value={value}>{children}</AdvisoryContext.Provider>
  );
}

export function useAdvisory() {
  const ctx = useContext(AdvisoryContext);
  if (!ctx) throw new Error("useAdvisory must be used within AdvisoryProvider");
  return ctx;
}
