import type { Language } from "@/types";
import { formatNumber } from "@/lib/format-date";

function toMs(date: Date | string): number {
  return typeof date === "string" ? new Date(date).getTime() : date.getTime();
}

export function formatRelativeTime(
  date: Date | string,
  lang: Language
): string {
  const now = Date.now();
  const then = toMs(date);
  const diffSec = Math.max(0, Math.floor((now - then) / 1000));

  if (diffSec < 60) {
    return lang === "bn" ? "এইমাত্র" : "Just now";
  }

  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) {
    if (lang === "bn") {
      return `${formatNumber(diffMin, lang)} মিনিট আগে`;
    }
    return diffMin === 1 ? "1 minute ago" : `${diffMin} minutes ago`;
  }

  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) {
    if (lang === "bn") {
      return `${formatNumber(diffHr, lang)} ঘণ্টা আগে`;
    }
    return diffHr === 1 ? "1 hour ago" : `${diffHr} hours ago`;
  }

  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 7) {
    if (lang === "bn") {
      return `${formatNumber(diffDay, lang)} দিন আগে`;
    }
    return diffDay === 1 ? "1 day ago" : `${diffDay} days ago`;
  }

  const diffWeek = Math.floor(diffDay / 7);
  if (lang === "bn") {
    return `${formatNumber(diffWeek, lang)} সপ্তাহ আগে`;
  }
  return diffWeek === 1 ? "1 week ago" : `${diffWeek} weeks ago`;
}
