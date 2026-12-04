import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

const dayFmt = new Intl.DateTimeFormat("en-US", { day: "numeric" });
const monthFmt = new Intl.DateTimeFormat("en-US", { month: "short" });
const monthDayFmt = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});
const fullFmt = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

/** "Oct 14–15, 2026" atau "Nov 30 – Dec 2, 2026" */
export function formatDateRange(startISO: string, endISO: string): string {
  const start = new Date(startISO);
  const end = new Date(endISO);
  const year = end.getFullYear();
  if (start.toDateString() === end.toDateString()) {
    return `${monthDayFmt.format(start)}, ${year}`;
  }
  const sameMonth =
    start.getMonth() === end.getMonth() &&
    start.getFullYear() === end.getFullYear();
  if (sameMonth) {
    return `${monthFmt.format(start)} ${dayFmt.format(start)}–${dayFmt.format(end)}, ${year}`;
  }
  return `${monthDayFmt.format(start)} – ${monthDayFmt.format(end)}, ${year}`;
}

export function formatFullDate(iso: string): string {
  return fullFmt.format(new Date(iso));
}

/** "OCT 14" — untuk chip tanggal & ticker */
export function formatShortChip(iso: string): string {
  const d = new Date(iso);
  return `${monthFmt.format(d)} ${dayFmt.format(d)}`.toUpperCase();
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}

export function getInitials(name: string): string {
  return name
    .replace(/[^a-zA-Z\s]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}
