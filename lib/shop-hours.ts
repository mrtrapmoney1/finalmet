/** Shop-local clock maths, shared by OpenStatus and StartRepair. No React, no data. */

export interface ShopHours {
  /** Weekday names the shop is open, as in `BUSINESS.openingHours.days`. */
  days: readonly string[];
  /** "HH:MM", 24-hour, shop-local. */
  opens: string;
  closes: string;
  /** "YYYY-MM-DD" shop-local dates when the regular hours may not apply. */
  holidays: readonly string[];
}

const SHOP_TZ = "America/Chicago";

/** "HH:MM" to [hour, minute]. */
export const parseTime = (hhmm: string): [number, number] => {
  const [h = "0", m = "0"] = hhmm.split(":");
  return [Number(h), Number(m)];
};

export const toMinutes = (hhmm: string) => {
  const [h, m] = parseTime(hhmm);
  return h * 60 + m;
};

/** The shop's local date, weekday and minute of day, whatever the visitor's time zone. */
export function shopNow(): { date: string; day: string; minute: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: SHOP_TZ,
    weekday: "long",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const date = `${get("year")}-${get("month")}-${get("day")}`;
  return { date, day: get("weekday"), minute: Number(get("hour")) * 60 + Number(get("minute")) };
}

/** Open right now, on regular hours. A holiday counts as closed: those hours aren't confirmed. */
export function isOpenNow({ days, opens, closes, holidays }: ShopHours): boolean {
  const { date, day, minute } = shopNow();
  return !holidays.includes(date) && days.includes(day) && minute >= toMinutes(opens) && minute < toMinutes(closes);
}
