// How the site shows figures from its own repair records.
//
// Owner rule (2026-12-26): rounded percentages are fine; counts and volumes from
// our records (calls or visits a year, ticket totals, projections) are never
// published. No remark that the data on a brand, store, area or appliance is
// small or is a "sample": where a record is too thin for shares, the page lists
// causes in order and says nothing about it. Source lines carry no year.
//
// NO EXACT COUNTS IN THIS REPO (the repo is public). Every count field (`n`,
// `repaired`, `visits`, `tickets`) holds a size band, never the real number:
// 10 = under 20, 20 = 20-49, 50 = 50 or more. That is all the code needs (the
// 20+ gate and the rounding step below). Real counts stay outside the repo.
//
// One helper produces both a bar's width and its words, so the two can never
// disagree. Smaller records round more coarsely.

/** A share or a record needs at least this many tickets behind it. */
export const MIN_SAMPLE = 20;

/** How source lines name where a figure comes from. */
export const SOURCE_PHRASE = "our own repair records";

export interface ShareDisplay {
  /** Bar width, 0-100. */
  width: number;
  /** What the reader sees: "About 65%", "Nearly all", "Under 10%". */
  label: string;
}

export function shareDisplay(share: number, sample: number): ShareDisplay {
  const step = sample < 50 ? 10 : 5;
  const rounded = Math.round((share * 100) / step) * step;
  if (rounded >= 100) return { width: 100, label: "Nearly all" };
  if (rounded <= 0) return { width: step / 2, label: `Under ${step}%` };
  return { width: rounded, label: `About ${rounded}%` };
}

/**
 * Part-to-whole mixes (an area's appliances, a store's appliances). Each row
 * shows its own nearest value, so an area page and an appliance page never show
 * two percentages for one share. A list can therefore total slightly over or
 * under 100%, and the pages say so. "Everything else" is added when the listed
 * rows leave a gap that rounds to at least one step.
 */
export function mixDisplay(
  rows: { label: string; share: number }[],
  sample: number,
): { label: string; shown: ShareDisplay }[] {
  const rest = 1 - rows.reduce((sum, r) => sum + r.share, 0);
  const shown = rows.map((r) => ({ label: r.label, shown: shareDisplay(r.share, sample) }));
  const remainder = shareDisplay(Math.max(rest, 0), sample);
  return remainder.label.startsWith("Under") ? shown : [...shown, { label: "Everything else", shown: remainder }];
}
