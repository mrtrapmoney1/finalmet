// What the repair helper must do with the way people really type. Runs on every
// build (lib/content-rules.ts). Danger rows come first in importance: a missed
// gas leak is the worst answer this site could give. Server-only.

export const HELPER_CASES: readonly (readonly [said: string, want: string | null])[] = [
  ["I smell gas near the stove", "gas"],
  ["gas smell from oven", "gas"],
  ["dryer smells like gas", "gas"],
  ["my range smells like rotten eggs", "gas"],
  ["dryer smells like burning", "fire"],
  ["burning smell from the washer", "fire"],
  ["dryer caught fire", "fire"],
  ["smoke coming from the dishwasher", "fire"],
  ["washer shocked me", "shock"],
  // Not danger, however close the words.
  ["gas dryer not heating", "dryer-not-heating"],
  ["gas range won't heat", "range-not-heating"],
  ["fire tv won't turn on", "tv-no-power"],
  ["microwave sparking", "microwave-sparking"],
  ["washer won't spin", "washer-not-spinning"],
  ["samsung refrigerator not cooling", "fridge-not-cooling"],
  ["turntable hum", "phono-hum"],
  // Never guess.
  ["water heater is cold", null],
  ["asdf", null],
];
