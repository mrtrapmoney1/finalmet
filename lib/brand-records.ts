// What our own tickets say about one authorized brand × one appliance.
//
// Feeds /brands/[brand]/[appliance]. A brand × appliance page exists ONLY when it
// has a record here: without real, pair-specific facts it would be a copy of its
// siblings with the brand name swapped (the doorway pattern). Brands with no
// record keep their appliances on /brands/[brand] instead. Server-only.
//
// SOURCE: our own repair records (see lib/field-notes.ts and lib/shares.ts;
// same privacy line: aggregate shares and hand-written lines only, never the
// export). A ticket counts for a pair by its make and appliance-type fields.
// `repaired` = tickets whose parts include at least one we could classify; a
// part family's `share` is of `repaired`, counted once per ticket, so shares
// don't sum to 100%.
//
// RULES (lib/content-rules.ts enforces them):
//  - No counts or volumes on the page: `n` and `repaired` are internal size
//    bands. Rounded percentages render through ShareBars.
//  - A page needs n >= 20; shares only when repaired >= 20. Otherwise parts
//    carry no `share`, the takeaway says "common", and nothing mentions why.
//  - No brand reliability claims and no brand-vs-brand comparisons.
//  - No dollar figures. `takeaway` is written by hand.

export interface PartShare {
  name: string;
  /** Share (0-1) of `repaired` that involved this part family. Omitted below 20 repaired. */
  share?: number;
}

export interface BrandApplianceRecord {
  /** Size band (lib/shares.ts) of tickets for this pair, never a count. Internal. */
  n: number;
  /** Size band of those with an identifiable part replaced. Internal. */
  repaired: number;
  /** Most common part families, most frequent first. */
  parts: PartShare[];
  /** One hand-written sentence: what our records show. */
  takeaway: string;
}

export const BRAND_APPLIANCE_RECORDS: Record<string, BrandApplianceRecord> = {
  "samsung/washer": {
    n: 50,
    repaired: 20,
    parts: [
      { name: "Drain pump", share: 0.64 },
      { name: "Suspension (dampers, springs)", share: 0.43 },
      { name: "Control board or inverter", share: 0.24 },
      { name: "Hoses", share: 0.19 },
    ],
    takeaway:
      "On Samsung washers, the drain pump is the part we replace most, with worn suspension dampers next.",
  },
  "samsung/dryer": {
    n: 20,
    repaired: 20,
    parts: [
      { name: "Drum rollers, idler or bearings", share: 0.44 },
      { name: "Heating element and its safety parts", share: 0.38 },
      { name: "Drive belt", share: 0.31 },
      { name: "Motor or blower", share: 0.22 },
    ],
    takeaway:
      "Samsung dryer repairs most often come down to the parts that carry the drum (rollers, idler and bearings), with the heating element and its safety parts next.",
  },
  "samsung/refrigerator": {
    n: 50,
    repaired: 20,
    parts: [
      { name: "Ice maker parts (maker, tray, auger, chute)", share: 0.85 },
      { name: "Control board", share: 0.44 },
      { name: "Defrost parts", share: 0.06 },
      { name: "Fans", share: 0.04 },
    ],
    takeaway:
      "Most Samsung refrigerator repairs involve ice maker parts, and the control board comes up often too.",
  },
  "samsung/dishwasher": {
    n: 20,
    repaired: 20,
    parts: [
      { name: "Sump or wash pump", share: 0.52 },
      { name: "Control board or keypad", share: 0.26 },
      { name: "Drain pump", share: 0.19 },
      { name: "Water valve", share: 0.19 },
    ],
    takeaway:
      "On Samsung dishwashers, the sump or wash pump is the part we replace most, then the control board.",
  },
  "samsung/range": {
    n: 20,
    repaired: 10,
    parts: [
      { name: "Control board or display" },
      { name: "Burner or element switches" },
      { name: "Elements" },
      { name: "Gas igniter or valve" },
    ],
    takeaway:
      "Common Samsung range repairs involve the control board or display and the burner and element switches.",
  },
  "lg/washer": {
    n: 20,
    repaired: 20,
    parts: [
      { name: "Drain pump", share: 0.44 },
      { name: "Control board or inverter", share: 0.38 },
      { name: "Suspension (dampers, springs)", share: 0.28 },
      { name: "Water inlet valve", share: 0.21 },
    ],
    takeaway:
      "LG washer repairs lead with the drain pump, with the control board or inverter close behind.",
  },
  "lg/refrigerator": {
    n: 50,
    repaired: 20,
    parts: [
      { name: "Ice maker parts (maker, tray, auger, chute)", share: 0.79 },
      { name: "Water valve or water-line parts", share: 0.36 },
      { name: "Fans", share: 0.21 },
      { name: "Control board", share: 0.11 },
    ],
    takeaway:
      "Ice maker parts were in most of our LG refrigerator repairs that needed parts, followed by the water valve and water-line parts. Fans and the control board come after those.",
  },
  "lg/dishwasher": {
    n: 20,
    repaired: 20,
    parts: [
      { name: "Control board or keypad", share: 0.33 },
      { name: "Spray arms", share: 0.21 },
      { name: "Sump or wash pump", share: 0.21 },
      { name: "Door gasket or seal", share: 0.17 },
    ],
    takeaway:
      "LG dishwasher repairs are spread out: the control board or keypad leads, with the spray arms and the sump or wash pump behind it.",
  },
  "lg/range": {
    n: 20,
    repaired: 20,
    parts: [
      { name: "Elements", share: 0.54 },
      { name: "Control board or display", share: 0.50 },
      { name: "Temperature sensor", share: 0.41 },
      { name: "Burner or element switches", share: 0.36 },
    ],
    takeaway:
      "On LG ranges, the elements and the control board are replaced about equally often, with the temperature sensor next.",
  },
  "ge-appliances/washer": {
    n: 50,
    repaired: 50,
    parts: [
      { name: "Control board or inverter", share: 0.53 },
      { name: "Drain pump", share: 0.41 },
      { name: "Door lock or latch", share: 0.26 },
      { name: "Suspension (dampers, springs)", share: 0.26 },
    ],
    takeaway:
      "GE washer repairs most often involve the control board, then the drain pump.",
  },
  "ge-appliances/dryer": {
    n: 50,
    repaired: 50,
    parts: [
      { name: "Heating element and its safety parts", share: 0.50 },
      { name: "Drum rollers, idler or bearings", share: 0.41 },
      { name: "Controls or timer", share: 0.33 },
      { name: "Internal lint duct", share: 0.28 },
    ],
    takeaway:
      "GE dryer repairs lead with the heating element and its safety parts, then the drum rollers, idler and bearings.",
  },
  "ge-appliances/refrigerator": {
    n: 50,
    repaired: 50,
    parts: [
      { name: "Water valve or water-line parts", share: 0.51 },
      { name: "Ice maker parts (maker, tray, auger, chute)", share: 0.40 },
      { name: "Control board", share: 0.26 },
      { name: "Fans", share: 0.18 },
    ],
    takeaway:
      "On GE refrigerators, the water valve and water-line parts lead, with ice maker parts next.",
  },
  "ge-appliances/dishwasher": {
    n: 50,
    repaired: 50,
    parts: [
      { name: "Control board or keypad", share: 0.49 },
      { name: "Spray arms", share: 0.31 },
      { name: "Sump or wash pump", share: 0.23 },
      { name: "Drain pump", share: 0.22 },
    ],
    takeaway:
      "The control board or keypad is in about half of GE dishwasher repairs, with the spray arms next.",
  },
  "ge-appliances/range": {
    n: 50,
    repaired: 50,
    parts: [
      { name: "Elements", share: 0.61 },
      { name: "Burner or element switches", share: 0.44 },
      { name: "Control board or display", share: 0.34 },
      { name: "Temperature sensor", share: 0.11 },
    ],
    takeaway:
      "GE range repairs most often involve the elements, then the burner or element switches.",
  },
  "frigidaire-electrolux/refrigerator": {
    n: 50,
    repaired: 20,
    parts: [
      { name: "Ice maker parts (maker, tray, auger, chute)", share: 0.40 },
      { name: "Water valve or water-line parts", share: 0.33 },
      { name: "Fans", share: 0.29 },
      { name: "Control board", share: 0.26 },
    ],
    takeaway:
      "Frigidaire and Electrolux refrigerator repairs are spread across ice maker parts, the water valve, fans and the control board, in that order.",
  },
  "frigidaire-electrolux/dishwasher": {
    n: 20,
    repaired: 10,
    parts: [
      { name: "Control board or keypad" },
      { name: "Drain pump" },
      { name: "Sump or wash pump" },
      { name: "Heater" },
    ],
    takeaway:
      "Common Frigidaire and Electrolux dishwasher repairs involve the control board or keypad and the drain pump.",
  },
  "frigidaire-electrolux/range": {
    n: 20,
    repaired: 20,
    parts: [
      { name: "Control board or display", share: 0.65 },
      { name: "Elements", share: 0.39 },
      { name: "Door glass or hinges", share: 0.26 },
      { name: "Gas igniter or valve", share: 0.17 },
    ],
    takeaway:
      "On Frigidaire and Electrolux ranges, the control board or display is the part we replace most, with the elements next.",
  },
};

export const brandApplianceRecord = (brand: string, appliance: string): BrandApplianceRecord | undefined =>
  BRAND_APPLIANCE_RECORDS[`${brand}/${appliance}`];
