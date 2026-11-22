// Data for the header's Services mega-menu.
//
// Built on the server (components/layout/Header.tsx) and handed to the client
// header as plain props, so the menu costs a few dozen strings in the page
// payload instead of shipping lib/symptoms.ts and lib/glossary.ts to every
// route's browser bundle.

import { SERVICES, type ServiceSlug } from "@/lib/business";
import { symptomBySlug, symptomsByService } from "@/lib/symptoms";

/**
 * The complaints most likely to be the exact words someone just typed — they
 * lead each column instead of array order. Every slug must exist in
 * lib/symptoms.ts; `servicesMenu()` fails the build if one doesn't.
 */
const FEATURED: Record<ServiceSlug, readonly string[]> = {
  appliance: ["fridge-not-cooling", "washer-not-spinning", "dryer-not-heating", "dishwasher-not-draining"],
  tv: ["tv-no-power", "tv-sound-no-picture", "tv-lines-on-screen", "tv-no-sound"],
  commercial: ["microwave-not-heating", "microwave-sparking", "microwave-keypad-dead", "microwave-uneven-heating"],
  audio: ["receiver-no-power", "phono-hum", "amp-distortion", "turntable-skipping"],
};

const BRAND_PREVIEW = 6;

export interface ServiceMenuColumn {
  slug: ServiceSlug;
  title: string;
  /** Every symptom filed under this service. */
  total: number;
  featured: readonly { slug: string; label: string }[];
  /** e.g. "Samsung, LG, GE Appliances, Frigidaire, Electrolux, Speed Queen +4 more" */
  brandLine: string;
}

export function servicesMenu(): ServiceMenuColumn[] {
  return SERVICES.map((service) => {
    const featured = FEATURED[service.slug].map((slug) => {
      const symptom = symptomBySlug(slug);
      if (!symptom) {
        throw new Error(`services-menu: featured slug "${slug}" is not in lib/symptoms.ts`);
      }
      return { slug: symptom.slug, label: symptom.label };
    });
    const preview = service.brands.slice(0, BRAND_PREVIEW);
    const rest = service.brands.length - preview.length;

    return {
      slug: service.slug,
      title: service.title,
      total: symptomsByService(service.slug).length,
      featured,
      brandLine: preview.join(", ") + (rest > 0 ? ` +${rest} more` : ""),
    };
  });
}
