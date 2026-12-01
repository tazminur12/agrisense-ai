import type { CropCalendarEvent } from "@/components/crop-calendar/crop-calendar-data";
import {
  resolveEventStatus,
  startOfDay,
} from "@/components/crop-calendar/crop-calendar-data";

const FIRED_KEY = "agrisense-crop-calendar-reminders-fired";

export interface CropCalendarReminder {
  event: CropCalendarEvent;
  messageBn: string;
  messageEn: string;
}

function loadFired(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(FIRED_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, string>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveFired(map: Record<string, string>) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(FIRED_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

function dayKey(date = new Date()): string {
  return startOfDay(date).toISOString().slice(0, 10);
}

export function evaluateCropCalendarReminders(
  events: CropCalendarEvent[],
  now = new Date()
): CropCalendarReminder[] {
  const fired = loadFired();
  const today = dayKey(now);
  const reminders: CropCalendarReminder[] = [];
  const nextFired = { ...fired };

  for (const event of events) {
    const status = resolveEventStatus(event, startOfDay(now));
    if (status !== "due" && status !== "missed") continue;
    if (!event.notificationType) continue;
    if (event.status === "done" || event.status === "skipped") continue;

    const fireKey = `${event.id}:${today}`;
    if (fired[fireKey]) continue;

    reminders.push({
      event,
      messageBn: `📅 ${event.titleBn} — ${event.farmNameBn} (${event.cropBn})। আজকের কাজ সম্পন্ন করুন।`,
      messageEn: `📅 ${event.titleEn} — ${event.farmNameEn} (${event.cropEn}). Complete today’s task.`,
    });
    nextFired[fireKey] = new Date(now).toISOString();
  }

  if (reminders.length > 0) saveFired(nextFired);
  return reminders;
}
