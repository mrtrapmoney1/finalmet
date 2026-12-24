// What the homepage search must answer first for the way people really type.
//
// lib/content-rules.ts runs these on every build, so a change to lib/match.ts
// or a symptom's wording that breaks one fails the build. Add a row whenever a
// wrong answer is found. Server-only.

export const TRIAGE_CASES: readonly (readonly [query: string, slug: string])[] = [
  ["dryer not heating", "dryer-not-heating"],
  ["samsung dryer not heating", "dryer-not-heating"],
  ["dryer won't start", "dryer-wont-start"],
  ["range not heating", "range-not-heating"],
  ["oven not heating", "range-not-heating"],
  ["stove not working", "range-not-heating"],
  ["fridge not cooling", "fridge-not-cooling"],
  ["samsung refrigerator not cooling", "fridge-not-cooling"],
  ["refrigerater not cooling", "fridge-not-cooling"],
  ["freezer not freezing", "fridge-not-cooling"],
  ["ice maker not working", "ice-maker-not-working"],
  ["washer won't spin", "washer-not-spinning"],
  ["washing machine wont spin", "washer-not-spinning"],
  ["lg washer not draining", "washer-not-draining"],
  ["washer leaking", "washer-leaking"],
  ["dishwasher not draining", "dishwasher-not-draining"],
  ["dishwasher leaking", "dishwasher-leaking"],
  ["error code", "appliance-error-code"],
  ["tv won't turn on", "tv-no-power"],
  ["samsung tv won't turn on", "tv-no-power"],
  ["tv has sound but no picture", "tv-sound-no-picture"],
  ["sound but no picture", "tv-sound-no-picture"],
  ["lines on tv", "tv-lines-on-screen"],
  ["microwave not heating", "microwave-not-heating"],
  ["microwave sparking", "microwave-sparking"],
  ["receiver won't turn on", "receiver-no-power"],
  ["turntable hum", "phono-hum"],
  ["turntable won't spin", "turntable-wont-spin"],
];
