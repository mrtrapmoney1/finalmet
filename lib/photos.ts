// Which photo closes which page, so sibling pages don't all end on the same kitchen.
//
// A photo that shows a recognizable machine stays on that brand's own pages, or on
// pages that name no brand: refrigerator and range are GE's Café line, laundry-pair is
// Electrolux, kitchen-set is Haier and Frigidaire, apartment-kitchen is GE.

import type { ApplianceSlug } from "@/lib/brands";
import type { ImageName } from "@/lib/images";

const NEUTRAL: ImageName = "kitchen";

const BY_APPLIANCE: Partial<Record<ApplianceSlug, ImageName>> = {
  refrigerator: "refrigerator",
  washer: "washer",
  dryer: "laundry-pair",
  dishwasher: "kitchen-set",
  range: "range",
};

const BY_BRAND: Record<string, Partial<Record<ApplianceSlug | "all", ImageName>>> = {
  "ge-appliances": { all: "apartment-kitchen", refrigerator: "refrigerator", range: "range" },
  "frigidaire-electrolux": { all: "kitchen-set", washer: "laundry-pair", dryer: "laundry-pair" },
  haier: { all: "kitchen-set" },
};

const BY_RETAILER: Record<string, ImageName> = {
  "home-depot": "range",
  costco: "refrigerator",
  "nebraska-furniture-mart": "kitchen-set",
  menards: "apartment-kitchen",
  lowes: "laundry-pair",
  "best-buy": "tv-living",
};

const BY_AREA: Record<string, ImageName> = {
  lincoln: "storefront",
  omaha: "kitchen-set",
  "council-bluffs": "apartment-kitchen",
  "grand-island": "laundry-pair",
};

export const photoForAppliance = (slug: ApplianceSlug): ImageName => BY_APPLIANCE[slug] ?? NEUTRAL;

export function photoForBrand(brand: string, appliance?: ApplianceSlug): ImageName {
  const own = BY_BRAND[brand];
  const isLaundry = appliance === "washer" || appliance === "dryer";
  return (appliance && own?.[appliance]) ?? own?.all ?? (isLaundry ? "washer" : NEUTRAL);
}

export const photoForRetailer = (slug: string): ImageName => BY_RETAILER[slug] ?? NEUTRAL;

export const photoForArea = (slug: string): ImageName => BY_AREA[slug] ?? NEUTRAL;
