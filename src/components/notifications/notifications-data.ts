export type NotificationType =
  | "fertilizer"
  | "irrigation"
  | "harvest"
  | "weather"
  | "market";

export type NotificationFilter = "all" | NotificationType;

export type NotificationDateGroup = "today" | "yesterday" | "thisWeek";

export interface AppNotification {
  id: string;
  type: NotificationType;
  messageBn: string;
  messageEn: string;
  createdAt: string;
  read: boolean;
}

function hoursAgo(hours: number): string {
  const d = new Date();
  d.setHours(d.getHours() - hours);
  return d.toISOString();
}

function daysAgo(days: number, hours = 10): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(hours, 0, 0, 0);
  return d.toISOString();
}

export const NOTIFICATION_ICONS: Record<NotificationType, string> = {
  fertilizer: "🌱",
  irrigation: "💧",
  harvest: "🌾",
  weather: "⚠️",
  market: "📈",
};

export const initialNotifications: AppNotification[] = [
  {
    id: "n1",
    type: "fertilizer",
    messageBn: "আপনার ধান ক্ষেতে আগামীকাল সার দেওয়ার উপযুক্ত সময়।",
    messageEn: "Tomorrow is a good time to fertilize your rice field.",
    createdAt: hoursAgo(2),
    read: false,
  },
  {
    id: "n2",
    type: "weather",
    messageBn: "আগামী ৪৮ ঘণ্টায় ভারী বৃষ্টির সম্ভাবনা — সেচ পরিকল্পনা সামঞ্জস্য করুন।",
    messageEn:
      "Heavy rain expected in the next 48 hours — adjust your irrigation plan.",
    createdAt: hoursAgo(5),
    read: false,
  },
  {
    id: "n3",
    type: "irrigation",
    messageBn: "আজ সকালে সেচ দেওয়ার সুপারিশ — মাটির আর্দ্রতা কমেছে।",
    messageEn:
      "Irrigation recommended this morning — soil moisture has dropped.",
    createdAt: hoursAgo(8),
    read: false,
  },
  {
    id: "n4",
    type: "harvest",
    messageBn: "আপনার গম ফসল কাটার সময় আসন্ন — আগামী সপ্তাহে প্রস্তুতি নিন।",
    messageEn:
      "Your wheat crop is nearing harvest — prepare for next week.",
    createdAt: daysAgo(1, 14),
    read: true,
  },
  {
    id: "n5",
    type: "fertilizer",
    messageBn: "টমেটো ক্ষেতে পটাশিয়াম সার প্রয়োগের সময় এসেছে।",
    messageEn: "Time to apply potassium fertilizer to your tomato field.",
    createdAt: daysAgo(1, 9),
    read: false,
  },
  {
    id: "n6",
    type: "weather",
    messageBn: "উচ্চ তাপমাত্রা সতর্কতা — বিকেলে সেচ দিন।",
    messageEn: "High temperature alert — irrigate in the evening.",
    createdAt: daysAgo(2, 11),
    read: true,
  },
  {
    id: "n7",
    type: "irrigation",
    messageBn: "বৃষ্টি হওয়ায় আজ সেচ বন্ধ রাখার পরামর্শ।",
    messageEn: "Rain today — skip irrigation as recommended.",
    createdAt: daysAgo(3, 8),
    read: true,
  },
  {
    id: "n8",
    type: "harvest",
    messageBn: "আলু ফসল সংগ্রহের জন্য মাটি শুকনো রাখুন।",
    messageEn: "Keep soil dry for potato harvest readiness.",
    createdAt: daysAgo(4, 16),
    read: true,
  },
  {
    id: "n9",
    type: "fertilizer",
    messageBn: "জৈব সার প্রয়োগের উপযুক্ত সময় — আগামী ৩ দিন।",
    messageEn: "Good window for organic fertilizer in the next 3 days.",
    createdAt: daysAgo(5, 10),
    read: true,
  },
  {
    id: "n10",
    type: "weather",
    messageBn: "ঝড় সতর্কতা বাতিল — সাধারণ আবহাওয়া ফিরে এসেছে।",
    messageEn: "Storm warning lifted — weather returning to normal.",
    createdAt: daysAgo(6, 7),
    read: true,
  },
];

export function getNotificationMessage(
  notification: AppNotification,
  lang: "bn" | "en"
): string {
  return lang === "bn" ? notification.messageBn : notification.messageEn;
}

export function getDateGroup(
  date: Date | string
): NotificationDateGroup | "earlier" {
  const now = new Date();
  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );
  const startOfYesterday = new Date(startOfToday);
  startOfYesterday.setDate(startOfYesterday.getDate() - 1);
  const startOfWeek = new Date(startOfToday);
  startOfWeek.setDate(startOfWeek.getDate() - 7);

  const parsed = typeof date === "string" ? new Date(date) : date;

  if (parsed >= startOfToday) return "today";
  if (parsed >= startOfYesterday) return "yesterday";
  if (parsed >= startOfWeek) return "thisWeek";
  return "earlier";
}

export const DATE_GROUP_ORDER: NotificationDateGroup[] = [
  "today",
  "yesterday",
  "thisWeek",
];
