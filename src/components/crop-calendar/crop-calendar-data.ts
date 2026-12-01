import type { NotificationType } from "@/components/notifications/notifications-data";

export type CropCalendarEventType =
  | "seed"
  | "irrigation"
  | "fertilizer"
  | "harvest"
  | "spray"
  | "other";

export type CropCalendarEventStatus =
  | "upcoming"
  | "due"
  | "done"
  | "skipped"
  | "missed";

export type CropCalendarStage =
  | "seedling"
  | "growth"
  | "flowering"
  | "harvest";

/** Schema-ready shape for future crop_calendar_events table */
export interface CropCalendarEvent {
  id: string;
  farmId: string;
  farmNameBn: string;
  farmNameEn: string;
  cropPlanId?: string;
  cropBn: string;
  cropEn: string;
  type: CropCalendarEventType;
  relatedStage?: CropCalendarStage;
  titleBn: string;
  titleEn: string;
  descBn: string;
  descEn: string;
  dueDate: string;
  windowStart?: string;
  windowEnd?: string;
  status: CropCalendarEventStatus;
  reminderOffsetHours: number;
  notificationType?: Extract<
    NotificationType,
    "fertilizer" | "irrigation" | "harvest"
  >;
  completedAt?: string | null;
  source: "plan" | "template" | "manual" | "weather";
}

const STORAGE_KEY = "agrisense-crop-calendar-overrides";

function isoDaysFromNow(days: number): string {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export const CROP_CALENDAR_PIPELINE = [
  "seed",
  "irrigation",
  "fertilizer",
  "harvest",
] as const;

export const initialCropCalendarEvents: CropCalendarEvent[] = [
  // —— Farm 1: Boro rice cycle ——
  {
    id: "cc-rice-seed",
    farmId: "farm-1",
    farmNameBn: "উত্তর মাঠ",
    farmNameEn: "North Field",
    cropBn: "ধান (বোরো)",
    cropEn: "Rice (Boro)",
    type: "seed",
    relatedStage: "seedling",
    titleBn: "বীজ বপন / চারা রোপণ",
    titleEn: "Seedling transplant",
    descBn: "বোরো চারা রোপণ সম্পন্ন করুন — সারি ও গভীরতা ঠিক রাখুন।",
    descEn: "Finish boro transplanting — keep row spacing and depth consistent.",
    dueDate: isoDaysFromNow(-18),
    windowStart: isoDaysFromNow(-22),
    windowEnd: isoDaysFromNow(-14),
    status: "done",
    reminderOffsetHours: 24,
    completedAt: isoDaysFromNow(-17),
    source: "template",
  },
  {
    id: "cc-rice-irrig-1",
    farmId: "farm-1",
    farmNameBn: "উত্তর মাঠ",
    farmNameEn: "North Field",
    cropBn: "ধান (বোরো)",
    cropEn: "Rice (Boro)",
    type: "irrigation",
    relatedStage: "growth",
    titleBn: "প্রথম সেচ",
    titleEn: "First irrigation",
    descBn: "রোপণের পর মাটিতে হালকা পানি ধরে রাখুন — শুকিয়ে গেলে সেচ দিন।",
    descEn: "Keep a shallow water film after transplant — irrigate if soil dries.",
    dueDate: isoDaysFromNow(-5),
    status: "done",
    reminderOffsetHours: 12,
    notificationType: "irrigation",
    completedAt: isoDaysFromNow(-5),
    source: "template",
  },
  {
    id: "cc-rice-fert-1",
    farmId: "farm-1",
    farmNameBn: "উত্তর মাঠ",
    farmNameEn: "North Field",
    cropBn: "ধান (বোরো)",
    cropEn: "Rice (Boro)",
    type: "fertilizer",
    relatedStage: "growth",
    titleBn: "ইউরিয়া সার প্রয়োগ",
    titleEn: "Urea top-dressing",
    descBn: "প্রথম টপ-ড্রেসিং — ভেজা মাটিতে ইউরিয়া দিন, তারপর হালকা সেচ।",
    descEn: "First top-dress — apply urea on moist soil, then light irrigation.",
    dueDate: isoDaysFromNow(0),
    windowStart: isoDaysFromNow(-1),
    windowEnd: isoDaysFromNow(2),
    status: "due",
    reminderOffsetHours: 24,
    notificationType: "fertilizer",
    source: "template",
  },
  {
    id: "cc-rice-irrig-2",
    farmId: "farm-1",
    farmNameBn: "উত্তর মাঠ",
    farmNameEn: "North Field",
    cropBn: "ধান (বোরো)",
    cropEn: "Rice (Boro)",
    type: "irrigation",
    relatedStage: "growth",
    titleBn: "বৃদ্ধির সেচ",
    titleEn: "Growth-stage irrigation",
    descBn: "গাছের বৃদ্ধি পর্যায়ে নিয়মিত পানি স্তর বজায় রাখুন।",
    descEn: "Maintain a steady water level through the vegetative stage.",
    dueDate: isoDaysFromNow(4),
    status: "upcoming",
    reminderOffsetHours: 24,
    notificationType: "irrigation",
    source: "template",
  },
  {
    id: "cc-rice-fert-2",
    farmId: "farm-1",
    farmNameBn: "উত্তর মাঠ",
    farmNameEn: "North Field",
    cropBn: "ধান (বোরো)",
    cropEn: "Rice (Boro)",
    type: "fertilizer",
    relatedStage: "flowering",
    titleBn: "দ্বিতীয় সার প্রয়োগ",
    titleEn: "Second fertilizer dose",
    descBn: "ফুল আসার আগে পটাশ ও ইউরিয়া ভারসাম্য রাখুন।",
    descEn: "Balance potash and urea before flowering begins.",
    dueDate: isoDaysFromNow(18),
    status: "upcoming",
    reminderOffsetHours: 48,
    notificationType: "fertilizer",
    source: "template",
  },
  {
    id: "cc-rice-harvest",
    farmId: "farm-1",
    farmNameBn: "উত্তর মাঠ",
    farmNameEn: "North Field",
    cropBn: "ধান (বোরো)",
    cropEn: "Rice (Boro)",
    type: "harvest",
    relatedStage: "harvest",
    titleBn: "ফসল কাটা প্রস্তুতি",
    titleEn: "Harvest preparation",
    descBn: "৮০–৮৫% দানা পেকে গেলে কাটা শুরু করুন — আবহাওয়া দেখে তারিখ ঠিক করুন।",
    descEn: "Start harvest at 80–85% grain maturity — confirm weather before cutting.",
    dueDate: isoDaysFromNow(55),
    windowStart: isoDaysFromNow(50),
    windowEnd: isoDaysFromNow(62),
    status: "upcoming",
    reminderOffsetHours: 72,
    notificationType: "harvest",
    source: "template",
  },

  // —— Farm 2: Tomato cycle ——
  {
    id: "cc-tomato-seed",
    farmId: "farm-2",
    farmNameBn: "দক্ষিণ বাগান",
    farmNameEn: "South Garden",
    cropBn: "টমেটো",
    cropEn: "Tomato",
    type: "seed",
    relatedStage: "seedling",
    titleBn: "টমেটো চারা রোপণ",
    titleEn: "Tomato transplant",
    descBn: "সকালে বা বিকেলে চারা রোপণ করুন — শিকড়ের চাপ কমাতে সেচ দিন।",
    descEn: "Transplant in morning/evening — irrigate to reduce transplant shock.",
    dueDate: isoDaysFromNow(-10),
    status: "done",
    reminderOffsetHours: 24,
    completedAt: isoDaysFromNow(-10),
    source: "template",
  },
  {
    id: "cc-tomato-irrig",
    farmId: "farm-2",
    farmNameBn: "দক্ষিণ বাগান",
    farmNameEn: "South Garden",
    cropBn: "টমেটো",
    cropEn: "Tomato",
    type: "irrigation",
    relatedStage: "growth",
    titleBn: "নিয়মিত সেচ",
    titleEn: "Regular irrigation",
    descBn: "পাতায় পানি না দিয়ে গোড়ায় সেচ দিন — ছত্রাক এড়াতে।",
    descEn: "Water at the base, not the leaves — reduces fungal risk.",
    dueDate: isoDaysFromNow(1),
    status: "upcoming",
    reminderOffsetHours: 12,
    notificationType: "irrigation",
    source: "weather",
  },
  {
    id: "cc-tomato-fert",
    farmId: "farm-2",
    farmNameBn: "দক্ষিণ বাগান",
    farmNameEn: "South Garden",
    cropBn: "টমেটো",
    cropEn: "Tomato",
    type: "fertilizer",
    relatedStage: "flowering",
    titleBn: "ফুল আসার সময় সার",
    titleEn: "Flowering fertilizer",
    descBn: "ফল ধরার আগে পটাশিয়াম সমৃদ্ধ সার দিন।",
    descEn: "Apply potassium-rich fertilizer before fruit set.",
    dueDate: isoDaysFromNow(7),
    status: "upcoming",
    reminderOffsetHours: 24,
    notificationType: "fertilizer",
    source: "template",
  },
  {
    id: "cc-tomato-harvest",
    farmId: "farm-2",
    farmNameBn: "দক্ষিণ বাগান",
    farmNameEn: "South Garden",
    cropBn: "টমেটো",
    cropEn: "Tomato",
    type: "harvest",
    relatedStage: "harvest",
    titleBn: "টমেটো সংগ্রহ",
    titleEn: "Tomato harvest",
    descBn: "রঙ ধরলে পর্যায়ক্রমে তুলুন — অতিরিক্ত পেকে যেতে দেবেন না।",
    descEn: "Pick as color develops — avoid overripe fruit on the vine.",
    dueDate: isoDaysFromNow(28),
    status: "upcoming",
    reminderOffsetHours: 48,
    notificationType: "harvest",
    source: "template",
  },
];

export function startOfDay(date = new Date()): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function resolveEventStatus(
  event: CropCalendarEvent,
  today = startOfDay()
): CropCalendarEventStatus {
  if (event.status === "done" || event.status === "skipped") {
    return event.status;
  }

  const due = startOfDay(new Date(event.dueDate));
  const windowStart = event.windowStart
    ? startOfDay(new Date(event.windowStart))
    : due;
  const windowEnd = event.windowEnd
    ? startOfDay(new Date(event.windowEnd))
    : due;

  if (today.getTime() > windowEnd.getTime()) return "missed";
  if (
    today.getTime() >= windowStart.getTime() &&
    today.getTime() <= windowEnd.getTime()
  ) {
    return "due";
  }
  if (today.getTime() === due.getTime()) return "due";
  if (today.getTime() < due.getTime()) return "upcoming";
  return "missed";
}

export function withResolvedStatuses(
  events: CropCalendarEvent[],
  today = startOfDay()
): CropCalendarEvent[] {
  return events.map((event) => ({
    ...event,
    status: resolveEventStatus(event, today),
  }));
}

type StatusOverride = Partial<
  Pick<CropCalendarEvent, "status" | "completedAt">
>;

export function loadCalendarOverrides(): Record<string, StatusOverride> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, StatusOverride>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function saveCalendarOverrides(
  overrides: Record<string, StatusOverride>
): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
  } catch {
    // ignore
  }
}

export function applyOverrides(
  events: CropCalendarEvent[],
  overrides: Record<string, StatusOverride>
): CropCalendarEvent[] {
  return events.map((event) => {
    const patch = overrides[event.id];
    if (!patch) return event;
    return { ...event, ...patch };
  });
}

export function getCalendarFarms(events: CropCalendarEvent[]) {
  const map = new Map<
    string,
    { id: string; nameBn: string; nameEn: string }
  >();
  for (const event of events) {
    if (!map.has(event.farmId)) {
      map.set(event.farmId, {
        id: event.farmId,
        nameBn: event.farmNameBn,
        nameEn: event.farmNameEn,
      });
    }
  }
  return Array.from(map.values());
}

export function sortCalendarEvents(events: CropCalendarEvent[]) {
  const order: Record<CropCalendarEventStatus, number> = {
    due: 0,
    upcoming: 1,
    missed: 2,
    done: 3,
    skipped: 4,
  };
  return [...events].sort((a, b) => {
    const sa = resolveEventStatus(a);
    const sb = resolveEventStatus(b);
    if (order[sa] !== order[sb]) return order[sa] - order[sb];
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
  });
}
