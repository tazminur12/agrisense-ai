import type { Language } from "@/types";

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"] as const;

const BN_MONTHS = [
  "জানুয়ারি",
  "ফেব্রুয়ারি",
  "মার্চ",
  "এপ্রিল",
  "মে",
  "জুন",
  "জুলাই",
  "আগস্ট",
  "সেপ্টেম্বর",
  "অক্টোবর",
  "নভেম্বর",
  "ডিসেম্বর",
] as const;

const EN_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

function toBanglaDigits(value: number | string): string {
  return String(value)
    .split("")
    .map((char) => {
      const digit = Number(char);
      return Number.isNaN(digit) ? char : BN_DIGITS[digit];
    })
    .join("");
}

export function formatDisplayDate(date: Date, lang: Language): string {
  const day = date.getDate();
  const month = date.getMonth();
  const year = date.getFullYear();

  if (lang === "bn") {
    return `${toBanglaDigits(day)} ${BN_MONTHS[month]}, ${toBanglaDigits(year)}`;
  }

  return `${EN_MONTHS[month]} ${day}, ${year}`;
}

export function formatMonthYear(date: Date | string, lang: Language): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const month = d.getMonth();
  const year = d.getFullYear();

  if (lang === "bn") {
    return `${BN_MONTHS[month]} ${toBanglaDigits(year)}`;
  }

  return `${EN_MONTHS[month]} ${year}`;
}

export function formatShortDate(date: Date | string, lang: Language): string {
  const parsed = typeof date === "string" ? new Date(date) : date;
  const day = parsed.getDate();
  const month = parsed.getMonth();

  if (lang === "bn") {
    return `${toBanglaDigits(day)} ${BN_MONTHS[month]}`;
  }

  return `${EN_MONTHS[month].slice(0, 3)} ${day}`;
}

export function formatLogTimestamp(date: Date | string, lang: Language): string {
  const parsed = typeof date === "string" ? new Date(date) : date;
  const datePart = formatShortDate(parsed, lang);
  const hours = parsed.getHours();
  const minutes = parsed.getMinutes().toString().padStart(2, "0");
  const time =
    lang === "bn"
      ? `${toBanglaDigits(hours)}:${toBanglaDigits(minutes)}`
      : `${hours}:${minutes}`;

  return `${datePart}, ${time}`;
}

export function formatNumber(value: number, lang: Language): string {
  if (lang === "bn") {
    return toBanglaDigits(value);
  }
  return String(value);
}

export function formatPercent(value: number, lang: Language): string {
  return `${formatNumber(value, lang)}%`;
}
