"use client";

import { useSyncExternalStore } from "react";
import { parseTime, shopNow, toMinutes, type ShopHours } from "@/lib/shop-hours";

interface OpenStatusProps extends ShopHours {
  /** Plain hours for the server render and no-JS visitors ("Monday-Friday, 7:30 AM to 6:00 PM"). */
  hours: string;
  className?: string;
}

const WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MINUTE_MS = 60_000;

const toClock = (hhmm: string) => {
  const [h, m] = parseTime(hhmm);
  const hour = h % 12 || 12;
  return `${hour}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "AM" : "PM"}`;
};

const DAY_MS = 86_400_000;

/** `days` calendar days after a "YYYY-MM-DD" date. UTC noon keeps DST out of it. */
const addDays = (date: string, days: number) =>
  new Date(Date.parse(`${date}T12:00:00Z`) + days * DAY_MS).toISOString().slice(0, 10);

const HOLIDAY_LINE = "Holiday hours may differ. Call before you come in.";

function statusLine({ days, opens, closes, holidays }: ShopHours) {
  const { date, day, minute } = shopNow();
  const isOpenDay = days.includes(day);
  if (holidays.includes(date)) return HOLIDAY_LINE;
  if (isOpenDay && minute >= toMinutes(opens) && minute < toMinutes(closes)) {
    return `Open now. Closes at ${toClock(closes)}.`;
  }
  if (isOpenDay && minute < toMinutes(opens)) {
    return `Closed now. Opens today at ${toClock(opens)}.`;
  }
  const today = WEEK.indexOf(day);
  const step = [1, 2, 3, 4, 5, 6, 7].find((n) => days.includes(WEEK[(today + n) % 7] ?? ""));
  if (step === undefined) return null;
  if (holidays.includes(addDays(date, step))) return `Closed now. ${HOLIDAY_LINE}`;
  const when = step === 1 ? "tomorrow" : WEEK[(today + step) % 7];
  return `Closed now. Opens ${when} at ${toClock(opens)}.`;
}

/* Re-check once a minute so a page left open flips at opening and closing time. */
const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, MINUTE_MS);
  return () => window.clearInterval(id);
};

/**
 * "Open now. Closes at 6 PM." next to a call button. The server render (and
 * no-JS) shows the plain hours; the live status replaces it after hydration.
 * On `holidays` it says to call first, because those hours aren't confirmed.
 */
export function OpenStatus({ hours, days, opens, closes, holidays, className }: OpenStatusProps) {
  const live = useSyncExternalStore(
    subscribe,
    () => statusLine({ days, opens, closes, holidays }),
    () => null,
  );
  return (
    <p className={className}>
      {live ?? `Hours: ${hours}.`}
    </p>
  );
}
