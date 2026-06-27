import { format } from "date-fns";

/** Formats a Date as "Dec 15, 2025 08:24 PM", matching  list columns. */
export function formatListDate(date: Date | string | null | undefined) {
  if (!date) return "";
  return format(new Date(date), "MMM d, yyyy hh:mm a");
}

/**
 * Formats a Date for the native `datetime-local` input used on the
 * create/update form, e.g. "2025-12-15T20:24".
 */
export function toDateTimeLocalValue(
  date: Date | string | null | undefined,
): string {
  if (!date) return "";
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours(),
  )}:${pad(d.getMinutes())}`;
}
