// What our own repair records show for products that have no page of their own: TVs, commercial
// microwaves, audio gear, wall ovens, cooktops, freezers, washer-dryer combos, stacked units, and
// brand x product rows. Server-only.
//
// To add data: add or edit one row. The pages pick it up (components/content/ProductRecords.tsx).
//  - `band` is the size band of repairs with an identified part (lib/shares.ts): 10 = under 20,
//    20 = 20-49, 50 = 50 or more. Never a count.
//  - Tier follows from the row: shares = percentages (needs band 20+); parts without shares =
//    "common repairs", order only; no parts = the product is named as one we repair.
//  - Store a share as the rounded figure to show (0.3 for "About 30%"). Shares come first in
//    the list, largest first. A part without a share is listed after them.
//  - `brand` is the slug of an authorized brand ("Amana Commercial" is written in full: that name
//    alone is allowed). Omit it for all brands together.
//  - No brand comparisons, no remarks about how much or little data a row has.
// lib/content-rules.ts enforces the gate, the order and the authorized list.

import { SERVICES } from "@/lib/business";
import { BRANDS, type ApplianceSlug } from "@/lib/brands";

export type ProductKey =
  | "washer"
  | "dryer"
  | "washer-dryer-combo"
  | "stacked-laundry"
  | "wall-oven"
  | "cooktop"
  | "freezer"
  | "tv"
  | "commercial-microwave"
  | "audio";

export interface ProductPart {
  name: string;
  share?: number;
}

export interface ProductRecord {
  product: ProductKey;
  brand?: string;
  band: 10 | 20 | 50;
  parts: ProductPart[];
}

export interface ProductInfo {
  plural: string;
  /** As in "Common wall oven repairs". */
  singular: string;
  /** The service it belongs to (lib/business.ts). */
  service: "appliance" | "tv" | "commercial" | "audio";
  /** An appliance brand must list all of these to be shown with the product. */
  needs?: ApplianceSlug[];
}

export const PRODUCTS: Record<ProductKey, ProductInfo> = {
  washer: { plural: "washers", singular: "washer", service: "appliance", needs: ["washer"] },
  dryer: { plural: "dryers", singular: "dryer", service: "appliance", needs: ["dryer"] },
  "washer-dryer-combo": { plural: "washer-dryer combos", singular: "washer-dryer combo", service: "appliance", needs: ["washer", "dryer"] },
  "stacked-laundry": { plural: "stacked washer-dryers", singular: "stacked washer-dryer", service: "appliance", needs: ["washer", "dryer"] },
  "wall-oven": { plural: "wall ovens", singular: "wall oven", service: "appliance", needs: ["range"] },
  cooktop: { plural: "cooktops", singular: "cooktop", service: "appliance", needs: ["range"] },
  freezer: { plural: "freezers", singular: "freezer", service: "appliance", needs: ["refrigerator"] },
  tv: { plural: "TVs", singular: "TV", service: "tv" },
  "commercial-microwave": { plural: "commercial microwaves", singular: "commercial microwave", service: "commercial" },
  audio: { plural: "audio equipment", singular: "audio", service: "audio" },
};

const slugOf = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** The display name of an authorized brand for this product, or undefined. */
export function productBrandName(product: ProductKey, slug: string): string | undefined {
  const info = PRODUCTS[product];
  if (info.service === "appliance") {
    const brand = BRANDS.find((b) => b.slug === slug);
    return brand && info.needs?.every((a) => brand.appliances.includes(a)) ? brand.name : undefined;
  }
  return SERVICES.find((s) => s.slug === info.service)?.brands.find((b) => b === slug || slugOf(b) === slug);
}

const rows = (names: string[]): ProductPart[] => names.map((name) => ({ name }));
const shares = (list: [string, number][]): ProductPart[] => list.map(([name, share]) => ({ name, share }));

const CONTROL = "Control board, inverter or timer";
const DRIVE = "Drive parts (belt, motor, clutch, gearcase, blower)";
const ROLLERS = "Drum rollers, idler or bearings";
const SUSPENSION = "Suspension (dampers, springs)";
const HEATING = "Heating element and its safety parts";

export const PRODUCT_RECORDS: ProductRecord[] = [
  // All brands together.
  {
    product: "washer-dryer-combo",
    band: 20,
    parts: [
      ...shares([["Drain pump", 0.5], [CONTROL, 0.3], [SUSPENSION, 0.3]]),
      ...rows([DRIVE, "Water inlet valve", "Internal lint duct", HEATING, ROLLERS, "Hoses"]),
    ],
  },
  {
    product: "stacked-laundry",
    band: 20,
    parts: shares([
      [CONTROL, 0.5], [DRIVE, 0.4], [ROLLERS, 0.3], ["Drain pump", 0.2], ["Door lock or latch", 0.2],
      ["Hoses", 0.2], [HEATING, 0.1], [SUSPENSION, 0.1], ["Internal lint duct", 0.1],
    ]),
  },
  {
    product: "tv",
    band: 50,
    parts: shares([["Main board", 0.5], ["Panel", 0.4], ["Power supply board", 0.35], ["Backlight (LED strips)", 0.15], ["T-Con board", 0.05]]),
  },
  {
    product: "commercial-microwave",
    band: 50,
    parts: shares([
      ["Magnetron", 0.55], ["Door switches and interlocks", 0.5], ["Antenna, stirrer or ceiling plate", 0.5], ["Fuse", 0.35],
      ["High-voltage capacitor, diode or transformer", 0.25], ["Motor or fan", 0.2], ["Door, latch or hinge", 0.15], ["Control board or keypad", 0.1],
    ]),
  },
  { product: "audio", band: 20, parts: shares([["Capacitors", 0.4], ["Belts", 0.3], ["Circuit boards", 0.2], ["Motors and drive parts", 0.1]]) },
  { product: "wall-oven", band: 10, parts: rows(["Control board or display", "Elements", "Temperature sensor"]) },
  { product: "cooktop", band: 10, parts: [] },
  { product: "freezer", band: 10, parts: [] },

  // Appliance brands.
  {
    product: "stacked-laundry",
    brand: "ge-appliances",
    band: 20,
    parts: shares([
      [CONTROL, 0.5], [DRIVE, 0.4], ["Door lock or latch", 0.3], ["Drain pump", 0.3], [ROLLERS, 0.3],
      ["Hoses", 0.1], [HEATING, 0.1], ["Internal lint duct", 0.1],
    ]),
  },
  { product: "washer-dryer-combo", brand: "ge-appliances", band: 10, parts: rows(["Drain pump", CONTROL, SUSPENSION, DRIVE, ROLLERS]) },
  { product: "wall-oven", brand: "ge-appliances", band: 10, parts: rows(["Control board or display"]) },
  { product: "cooktop", brand: "ge-appliances", band: 10, parts: [] },
  { product: "washer-dryer-combo", brand: "lg", band: 10, parts: rows(["Drain pump", "Water inlet valve", CONTROL, SUSPENSION, HEATING]) },
  { product: "dryer", brand: "lg", band: 10, parts: rows([HEATING, ROLLERS, "Motor or blower", "Controls or timer", "Drive belt"]) },
  { product: "stacked-laundry", brand: "lg", band: 10, parts: [] },
  { product: "washer-dryer-combo", brand: "samsung", band: 10, parts: rows(["Internal lint duct", "Hoses", "Water inlet valve"]) },
  { product: "wall-oven", brand: "samsung", band: 10, parts: [] },
  { product: "dryer", brand: "frigidaire-electrolux", band: 10, parts: rows([ROLLERS, "Drive belt"]) },
  { product: "washer", brand: "frigidaire-electrolux", band: 10, parts: rows(["Drain pump", "Control board or inverter", SUSPENSION, "Water inlet valve"]) },
  { product: "stacked-laundry", brand: "frigidaire-electrolux", band: 10, parts: rows([DRIVE, CONTROL, ROLLERS, SUSPENSION, "Hoses"]) },
  { product: "cooktop", brand: "frigidaire-electrolux", band: 10, parts: [] },
  { product: "freezer", brand: "frigidaire-electrolux", band: 10, parts: [] },
  { product: "wall-oven", brand: "frigidaire-electrolux", band: 10, parts: [] },

  // TV brands.
  {
    product: "tv",
    brand: "samsung",
    band: 20,
    parts: shares([["Panel", 0.6], ["Power supply board", 0.4], ["Main board", 0.3], ["Backlight (LED strips)", 0.1]]),
  },
  { product: "tv", brand: "lg", band: 10, parts: rows(["Main board", "Power supply board", "Backlight (LED strips)", "Panel"]) },
  { product: "tv", brand: "sony", band: 10, parts: rows(["Main board", "T-Con board", "Power supply board"]) },
  { product: "tv", brand: "vizio", band: 10, parts: rows(["Main board", "Power supply board", "Backlight (LED strips)", "Panel"]) },
  { product: "tv", brand: "sharp", band: 10, parts: rows(["Main board", "Backlight (LED strips)", "Panel"]) },

  // Commercial microwave brands: separate lists, never compared.
  {
    product: "commercial-microwave",
    brand: "Amana Commercial",
    band: 20,
    parts: shares([
      ["Magnetron", 0.6], ["Door switches and interlocks", 0.6], ["Antenna, stirrer or ceiling plate", 0.4], ["Fuse", 0.2],
      ["Motor or fan", 0.2], ["High-voltage capacitor, diode or transformer", 0.2], ["Control board or keypad", 0.1], ["Door, latch or hinge", 0.1],
    ]),
  },
  {
    product: "commercial-microwave",
    brand: "menumaster",
    band: 20,
    parts: shares([
      ["Antenna, stirrer or ceiling plate", 0.6], ["Fuse", 0.5], ["Door switches and interlocks", 0.4], ["Magnetron", 0.4],
      ["High-voltage capacitor, diode or transformer", 0.3], ["Door, latch or hinge", 0.2], ["Motor or fan", 0.2], ["Control board or keypad", 0.1],
    ]),
  },

  // Audio brands.
  { product: "audio", brand: "pioneer", band: 10, parts: rows(["Belts", "Capacitors"]) },
];

/** 1 = percentages, 2 = order only, 3 = named. */
export const tierOf = (r: ProductRecord): 1 | 2 | 3 =>
  r.parts.length === 0 ? 3 : r.parts.some((p) => p.share !== undefined) ? 1 : 2;

export const productRecords = (match: (r: ProductRecord) => boolean) => PRODUCT_RECORDS.filter(match);
