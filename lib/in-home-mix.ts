// What our in-home calls are for, across the whole service area.
//
// Owner rule (2026-12-26): figures from our records are stated for all calls together,
// never by city or area. Don't add a second record here for a town, zip or region.
// `visits` is a size band and each share is rounded (lib/shares.ts has the rules).

import type { ApplianceSlug } from "@/lib/brands";

export interface InHomeMix {
  /** Size band (lib/shares.ts). Internal, never shown. */
  visits: number;
  /** Share (0-1) of in-home calls per appliance, largest first. */
  byAppliance: { appliance: ApplianceSlug; share: number }[];
}

export const IN_HOME_MIX: InHomeMix = {
  visits: 50,
  byAppliance: [
    { appliance: "refrigerator", share: 0.29 },
    { appliance: "washer", share: 0.25 },
    { appliance: "dishwasher", share: 0.18 },
    { appliance: "range", share: 0.12 },
    { appliance: "dryer", share: 0.11 },
  ],
};
