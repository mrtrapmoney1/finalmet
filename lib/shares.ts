// How the site shows numbers from its own repair records.
//
// Owner rule (2026-10-11): no raw tallies ("61 of 115 repairs", "789
// tickets"). Pages show rounded shares and rounded yearly projections, and say
// they come from a sample of our 2025 repairs.
//
// NO EXACT COUNTS IN THIS REPO (owner rule, 2026-11-21: the repo is public).
// Every count field (`n`, `repaired`, `visits`, `tickets`) holds a size band,
// never the real number: 10 = under 20, 20 = 20-49, 50 = 50 or more. That is
// all the code needs (the 20+ gate and the rounding step below). Every `pace`
// is already rounded the way paceDisplay() shows it. Real counts stay in the
// local pipeline; write only bands and rounded paces here.
//
// One helper produces both a bar's width and its words, so the two can never
// disagree. Smaller samples round more coarsely: "47%" from 30 repairs would
// be false precision.

/** A share or a record needs at least this many tickets behind it. */
export const MIN_SAMPLE = 20;

/** The sample every figure on the site comes from. */
export const SAMPLE = {
  year: 2025,
  /** Size band of the 2025 sample (see the header), never a count. */
  tickets: 50,
  /** May-Dec 2025 scaled to 12 months (Jan-Apr 2025 are sparse in the export). */
  annualPace: 3100,
} as const;

/** "a sample of our 2025 repairs", for source lines. */
export const SAMPLE_PHRASE = `a sample of our ${SAMPLE.year} repairs`;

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
 * Part-to-whole mixes (an area's appliances, a store's appliances) must add up
 * to 100% on screen, so they round together (largest remainder) instead of row
 * by row. The last row is "Everything else" when the listed rows leave a gap.
 * Cause lists don't use this: one repair can involve several parts.
 */
export function mixDisplay(
  rows: { label: string; share: number }[],
  sample: number,
): { label: string; shown: ShareDisplay }[] {
  const step = sample < 50 ? 10 : 5;
  const rest = 1 - rows.reduce((sum, r) => sum + r.share, 0);
  const all = rest > 0.005 ? [...rows, { label: "Everything else", share: rest }] : rows;
  const units = all.map((r) => (r.share * 100) / step);
  const floors = units.map(Math.floor);
  let left = 100 / step - floors.reduce((a, b) => a + b, 0);
  const order = units.map((u, i) => [u - (floors[i] ?? 0), i] as const).sort((a, b) => b[0] - a[0]);
  const alloc = [...floors];
  for (const [, i] of order) {
    if (left <= 0) break;
    alloc[i] = (alloc[i] ?? 0) + 1;
    left -= 1;
  }
  return all
    .map((r, i) => {
      const pct = (alloc[i] ?? 0) * step;
      const shown: ShareDisplay = pct <= 0 ? { width: step / 2, label: `Under ${step}%` } : { width: pct, label: `About ${pct}%` };
      return { label: r.label, shown };
    })
    .filter((r, i) => !(i === all.length - 1 && r.label === "Everything else" && !alloc[i]));
}

/** A yearly projection, rounded so it never reads as a count: 84 → "about 80", 1,078 → "about 1,100".
 *  `capital` for a stat row that stands alone ("About 1,100"). */
export function paceDisplay(perYear: number, capital = false): string {
  const step = perYear < 1000 ? 10 : 100;
  const rounded = Math.max(step, Math.round(perYear / step) * step);
  return `${capital ? "About" : "about"} ${rounded.toLocaleString("en-US")}`;
}
