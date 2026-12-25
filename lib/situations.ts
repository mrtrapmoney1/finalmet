import { KITCHEN_SITUATIONS } from "@/lib/situations-kitchen";
import { LAUNDRY_SITUATIONS } from "@/lib/situations-laundry";
import { SHOP_SITUATIONS } from "@/lib/situations-shop";

/**
 * Situations the repair helper answers beyond the written guides (/fix/*).
 * People bring in far more than the guides cover: a door that won't close, a
 * burner that won't turn off, a tape deck that eats tapes. The wording is our
 * own. Server-only: the helper loads it as data, on demand.
 *
 * RULES for adding one:
 *  - `aka` is how people say it, never a quote from a customer.
 *  - `checks` are safe, from outside the machine, and never a repair. If the
 *    right move is to stop, leave `checks` out and set `off`.
 *  - A breaker or GFCI is reset once at most. Never an extension cord.
 *  - `look` is what a technician checks. It is not a finding from our records,
 *    so no shares, no "usually" and no rankings.
 *  - No prices, no promises, no brand reliability.
 *  - Add the words people use to lib/helper-cases.ts.
 */
export interface Situation {
  slug: string;
  /** Slug in REPAIR_ITEMS (lib/start-repair.ts). Null: any appliance. */
  item: string | null;
  /** Key into MACHINE_WORDS (lib/match.ts), when the item's own words are too narrow. */
  machine?: string;
  label: string;
  aka: string[];
  /** One or two sentences: what it means for you. */
  answer: string;
  checks?: string[];
  stop: string;
  look: string[];
  /** True when the first move is to stop using it. */
  off?: boolean;
  /** An official source worth reading. Government or manufacturer pages only. */
  link?: { label: string; href: string };
}

/** Key into MACHINE_WORDS (lib/match.ts) for each item. */
export const MACHINE_OF: Readonly<Record<string, string>> = {
  refrigerator: "fridge",
  washer: "washer",
  dryer: "dryer",
  dishwasher: "dishwasher",
  range: "range",
  tv: "tv",
  commercial: "microwave",
  audio: "audio",
};

export const SITUATIONS: readonly Situation[] = [
  ...KITCHEN_SITUATIONS,
  ...LAUNDRY_SITUATIONS,
  ...SHOP_SITUATIONS,
];
