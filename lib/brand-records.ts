// What our own tickets say about one authorized brand × one appliance.
//
// Feeds /brands/[brand]/[appliance]. A brand × appliance page exists ONLY when it
// has a record here: without real, pair-specific facts it would be a copy of its
// siblings with the brand name swapped (the doorway pattern). Brands with no
// record keep their appliances on /brands/[brand] instead. Server-only.
//
// SOURCE: a sample of our 2025 repairs (see lib/field-notes.ts and
// lib/shares.ts; same privacy line: aggregate numbers and hand-written lines
// only, never the export). A ticket counts for a pair by its make and
// appliance-type fields. `repaired` = tickets whose parts include at least one
// we could classify; a part family's `share` is of `repaired`, counted once per
// ticket, so shares don't sum to 100%.
//
// RULES (lib/content-rules.ts enforces the numeric ones):
//  - No raw tallies on the page: `n` and `repaired` are internal gates; `pace`
//    renders rounded, shares render through ShareBars.
//  - n >= 20 (2025) for a page to exist; shares only when repaired >= 20,
//    otherwise parts carry no `share` and the page lists them in order.
//  - No brand reliability claims and no brand-vs-brand comparisons. The brand
//    mix follows the warranty work we're sent, not failure rates.
//  - No dollar figures. `takeaway` is written by hand from the counts.

export interface PartShare {
  name: string;
  /** Share (0-1) of `repaired` that involved this part family. Omitted below 20 repaired. */
  share?: number;
}

export interface BrandApplianceRecord {
  /** Size band (lib/shares.ts) of 2025 tickets for this pair, never a count. Internal. */
  n: number;
  /** Size band of those with an identifiable part replaced. Internal. */
  repaired: number;
  /** Projected tickets a year (May-Dec 2025 x 12/8), stored already rounded. */
  pace: number;
  /** Most common part families, most frequent first. */
  parts: PartShare[];
  /** One hand-written sentence: what the 2025 sample shows. */
  takeaway: string;
}

export const BRAND_APPLIANCE_RECORDS: Record<string, BrandApplianceRecord> = {
  "samsung/washer": {
    n: 50,
    repaired: 20,
    pace: 90,
    parts: [
      { name: "Drain pump", share: 0.65 },
      { name: "Suspension (dampers, springs)", share: 0.43 },
      { name: "Control board or inverter", share: 0.24 },
      { name: "Hoses", share: 0.19 },
    ],
    takeaway:
      "On Samsung washers in our 2025 sample, the drain pump was the part we replaced most, with worn suspension dampers next.",
  },
  "samsung/dryer": {
    n: 20,
    repaired: 20,
    pace: 50,
    parts: [
      { name: "Drum rollers, idler or bearings", share: 0.44 },
      { name: "Heating element and its safety parts", share: 0.38 },
      { name: "Drive belt", share: 0.31 },
      { name: "Motor or blower", share: 0.22 },
    ],
    takeaway:
      "Samsung dryer repairs in our 2025 sample most often came down to the parts that carry the drum (rollers, idler and bearings), with the heating element and its safety parts next.",
  },
  "samsung/refrigerator": {
    n: 50,
    repaired: 20,
    pace: 130,
    parts: [
      { name: "Ice maker parts (maker, tray, auger, chute)", share: 0.85 },
      { name: "Control board", share: 0.44 },
      { name: "Defrost parts", share: 0.06 },
      { name: "Fans", share: 0.04 },
    ],
    takeaway:
      "Most Samsung refrigerator repairs in our 2025 sample involved ice maker parts, and the control board came up often too.",
  },
  "samsung/dishwasher": {
    n: 20,
    repaired: 20,
    pace: 70,
    parts: [
      { name: "Sump or wash pump", share: 0.52 },
      { name: "Control board or keypad", share: 0.26 },
      { name: "Drain pump", share: 0.19 },
      { name: "Water valve", share: 0.19 },
    ],
    takeaway:
      "On Samsung dishwashers in our 2025 sample, the sump or wash pump was the part we replaced most, then the control board.",
  },
  "samsung/range": {
    n: 20,
    repaired: 10,
    pace: 40,
    parts: [
      { name: "Control board or display" },
      { name: "Burner or element switches" },
      { name: "Elements" },
      { name: "Gas igniter or valve" },
    ],
    takeaway:
      "Samsung range repairs in our 2025 sample most often involved the control board or display, then the burner and element switches.",
  },
  "lg/washer": {
    n: 20,
    repaired: 20,
    pace: 60,
    parts: [
      { name: "Drain pump", share: 0.45 },
      { name: "Control board or inverter", share: 0.38 },
      { name: "Suspension (dampers, springs)", share: 0.28 },
      { name: "Water inlet valve", share: 0.21 },
    ],
    takeaway:
      "LG washer repairs in our 2025 sample led with the drain pump, with the control board or inverter close behind.",
  },
  "lg/refrigerator": {
    n: 50,
    repaired: 20,
    pace: 90,
    parts: [
      { name: "Ice maker parts (maker, tray, auger, chute)", share: 0.79 },
      { name: "Water valve or water-line parts", share: 0.36 },
      { name: "Fans", share: 0.21 },
      { name: "Control board", share: 0.11 },
    ],
    takeaway:
      "Ice maker parts were in most LG refrigerator repairs in our 2025 sample, followed by the water valve and water-line parts.",
  },
  "lg/dishwasher": {
    n: 20,
    repaired: 20,
    pace: 50,
    parts: [
      { name: "Control board or keypad", share: 0.33 },
      { name: "Spray arms", share: 0.21 },
      { name: "Sump or wash pump", share: 0.21 },
      { name: "Door gasket or seal", share: 0.17 },
    ],
    takeaway:
      "LG dishwasher repairs in our 2025 sample were spread out: the control board or keypad led, with the spray arms and the sump or wash pump behind it.",
  },
  "lg/range": {
    n: 20,
    repaired: 20,
    pace: 30,
    parts: [
      { name: "Elements", share: 0.55 },
      { name: "Control board or display", share: 0.50 },
      { name: "Temperature sensor", share: 0.41 },
      { name: "Burner or element switches", share: 0.36 },
    ],
    takeaway:
      "On LG ranges in our 2025 sample, the elements and the control board were replaced about equally often, with the temperature sensor next.",
  },
  "ge-appliances/washer": {
    n: 50,
    repaired: 50,
    pace: 300,
    parts: [
      { name: "Control board or inverter", share: 0.53 },
      { name: "Drain pump", share: 0.41 },
      { name: "Door lock or latch", share: 0.26 },
      { name: "Suspension (dampers, springs)", share: 0.26 },
    ],
    takeaway:
      "GE washer repairs in our 2025 sample most often involved the control board, then the drain pump.",
  },
  "ge-appliances/dryer": {
    n: 50,
    repaired: 50,
    pace: 170,
    parts: [
      { name: "Heating element and its safety parts", share: 0.50 },
      { name: "Drum rollers, idler or bearings", share: 0.41 },
      { name: "Controls or timer", share: 0.33 },
      { name: "Internal lint duct", share: 0.28 },
    ],
    takeaway:
      "GE dryer repairs in our 2025 sample led with the heating element and its safety parts, then the drum rollers, idler and bearings.",
  },
  "ge-appliances/refrigerator": {
    n: 50,
    repaired: 50,
    pace: 270,
    parts: [
      { name: "Water valve or water-line parts", share: 0.51 },
      { name: "Ice maker parts (maker, tray, auger, chute)", share: 0.40 },
      { name: "Control board", share: 0.26 },
      { name: "Fans", share: 0.18 },
    ],
    takeaway:
      "On GE refrigerators in our 2025 sample, the water valve and water-line parts led, with ice maker parts next.",
  },
  "ge-appliances/dishwasher": {
    n: 50,
    repaired: 50,
    pace: 230,
    parts: [
      { name: "Control board or keypad", share: 0.49 },
      { name: "Spray arms", share: 0.31 },
      { name: "Sump or wash pump", share: 0.23 },
      { name: "Drain pump", share: 0.22 },
    ],
    takeaway:
      "The control board or keypad was in about half the GE dishwasher repairs in our 2025 sample, with the spray arms next.",
  },
  "ge-appliances/range": {
    n: 50,
    repaired: 50,
    pace: 140,
    parts: [
      { name: "Elements", share: 0.61 },
      { name: "Burner or element switches", share: 0.44 },
      { name: "Control board or display", share: 0.34 },
      { name: "Temperature sensor", share: 0.11 },
    ],
    takeaway:
      "GE range repairs in our 2025 sample most often involved the elements, then the burner or element switches.",
  },
  "frigidaire-electrolux/refrigerator": {
    n: 50,
    repaired: 20,
    pace: 130,
    parts: [
      { name: "Ice maker parts (maker, tray, auger, chute)", share: 0.40 },
      { name: "Water valve or water-line parts", share: 0.33 },
      { name: "Fans", share: 0.29 },
      { name: "Control board", share: 0.26 },
    ],
    takeaway:
      "Frigidaire and Electrolux refrigerator repairs in our 2025 sample were spread across ice maker parts, the water valve, fans and the control board, in that order.",
  },
  "frigidaire-electrolux/dishwasher": {
    n: 20,
    repaired: 10,
    pace: 30,
    parts: [
      { name: "Control board or keypad" },
      { name: "Drain pump" },
      { name: "Sump or wash pump" },
      { name: "Heater" },
    ],
    takeaway:
      "Frigidaire and Electrolux dishwasher repairs in our 2025 sample most often involved the control board or keypad, then the drain pump.",
  },
  "frigidaire-electrolux/range": {
    n: 20,
    repaired: 20,
    pace: 50,
    parts: [
      { name: "Control board or display", share: 0.65 },
      { name: "Elements", share: 0.39 },
      { name: "Door glass or hinges", share: 0.26 },
      { name: "Gas igniter or valve", share: 0.17 },
    ],
    takeaway:
      "On Frigidaire and Electrolux ranges in our 2025 sample, the control board or display was the part we replaced most, with the elements next.",
  },
};

export const brandApplianceRecord = (brand: string, appliance: string): BrandApplianceRecord | undefined =>
  BRAND_APPLIANCE_RECORDS[`${brand}/${appliance}`];
