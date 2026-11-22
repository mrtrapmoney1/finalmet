// Business facts — single source of truth, mirrors standards/company-facts.md.
// Keep copy advertising-oriented; avoid definitive liability/guarantee statements.

export const BUSINESS = {
  name: "Metro TV & Appliances",
  shortName: "Metro TV & Appliances",
  legalAlt: "Metro TV/Audiotech and Appliance Services",
  address: "1107 North Cotner Blvd, Lincoln, NE 68505",
  street: "1107 North Cotner Blvd",
  city: "Lincoln",
  state: "NE",
  zip: "68505",
  phone: "(402) 466-9090",
  phoneHref: "tel:+14024669090",
  /** Schema.org wants the international form. */
  phoneIntl: "+1-402-466-9090",
  fax: "(402) 466-2757",
  faxIntl: "+1-402-466-2757",
  email: "service@metrotv-audiotech.com", // monitored inbox; the site's only non-phone lead path
  hours: "Monday-Friday, 7:30 AM to 6:00 PM",
  hoursShort: "Mon-Fri 7:30a-6p",
  /** Machine-readable form of `hours`, for structured data. Keep the two in step. */
  openingHours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "07:30",
    closes: "18:00",
  },
  founded: 1947,
  yearsInService: new Date().getFullYear() - 1947,
  url: "https://metrotv-audiotech.com",
  geo: { lat: 40.8241127, lng: -96.6336259 },
  mapUrl:
    "https://www.google.com/maps/place/Metro+TV%2FAudiotech+and+Appliance+Services/@40.8241167,-96.6362008,17z",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=1107+North+Cotner+Blvd+Lincoln+NE+68505",
  /**
   * Where /review sends people to leave a Google review.
   *
   * Today this is the Business Profile listing, which works: a customer can
   * review from there. **Replace it with the short link from GBP's own "Ask for
   * reviews" button** — that one opens the write-a-review dialog directly
   * instead of making the customer find it, which is the whole difference
   * between a card someone acts on and one they don't.
   *
   * Don't hand-construct a review URL from a place ID; the format has variants
   * and GBP hands you the correct one.
   */
  reviewUrl:
    "https://www.google.com/maps/place/Metro+TV%2FAudiotech+and+Appliance+Services/@40.8241167,-96.6362008,17z",
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61561967326627",
    instagram: "https://instagram.com/metrotva/",
    bbb: "https://www.bbb.org/us/ne/lincoln/profile/computer-repair/metro-tvaudio-tech-0714-207002332",
  },
  // Diagnostic fees — applied toward the repair if you proceed. "Fee", not
  // "deductible": deductible implies insurance, and coverage is the provider's
  // call, not ours (standards/voice-tone-standard.md). See lib/glossary.ts.
  diagnostic: {
    dropOff: "$42.90",
    inHomeLincolnOmaha: "$149.08",
    inHomeExtended: "$175.08",
  },
  // The only repair-warranty figure to publish (owner-stated, 2026-06-24) — covers
  // defective OEM parts and recurrence of the same issue from Metro's workmanship on
  // out-of-pocket ("paying out of pocket" / no third-party coverage) repairs. Don't
  // generalize this into a blanket claim for warranty-covered repairs, whose terms
  // belong to the provider.
  warranty: {
    outOfPocket: "30 days",
  },
} as const;

export type DeliveryModel = "in-home" | "drop-off";

/** The four service lines. Narrowed so anything keyed by service — symptoms,
 *  photos, icons — fails at build time rather than silently missing a case. */
export type ServiceSlug = "appliance" | "tv" | "commercial" | "audio";

export interface Service {
  slug: ServiceSlug;
  title: string;
  tagline: string;
  description: string;
  brands: string[];
  delivery: DeliveryModel;
  /** Drop-off service we can also collect from the customer's location
   *  (owner-confirmed 2026-10-11 for commercial microwaves). */
  pickup?: boolean;
  audience: string;
  /** Real board/component-level work we perform — the technical vernacular. */
  capabilities: string[];
}

/** Short delivery label for meta rows ("In-home · 200+ zips"). */
export function deliveryShort(s: Service): string {
  if (s.delivery === "in-home") return "In-home · 200+ zips";
  return s.pickup ? "Drop-off or pickup" : "Lincoln shop drop-off";
}

/** Delivery label for eyebrows and service cards ("Shop drop-off"). */
export function deliveryLabel(s: Service): string {
  if (s.delivery === "in-home") return "In-home service";
  return s.pickup ? "Shop drop-off or pickup" : "Shop drop-off";
}

export const SERVICES: Service[] = [
  {
    slug: "appliance",
    title: "Appliance Repair",
    tagline: "Factory-authorized in-home repair across 200+ zip codes.",
    description:
      "Washers, dryers, refrigerators, dishwashers and ranges, diagnosed to the root cause and repaired with original manufacturer parts.",
    brands: [
      "Samsung", "LG", "GE Appliances", "Frigidaire", "Electrolux", "Speed Queen",
      "Haier", "Midea", "Fisher & Paykel", "Kenmore",
    ],
    delivery: "in-home",
    audience: "Homeowners across Nebraska & western Iowa",
    capabilities: [
      "Fault-code diagnostics",
      "ECM / control-board reads",
      "Motor-terminal voltage testing",
    ],
  },
  {
    slug: "tv",
    title: "TV Repair",
    tagline: "Board-level repair. Drop off at our Lincoln shop.",
    description:
      "PSU, T-Con, LED driver and A-board work for homes and for the bars, restaurants and gyms that run screens all day.",
    brands: [
      "Samsung", "LG", "Sony", "Vizio", "TCL", "Hisense", "Insignia", "Toshiba",
      "Philips", "Sharp", "Panasonic",
    ],
    delivery: "drop-off",
    audience: "Households & local businesses",
    capabilities: [
      "Power-supply (PSU) repair",
      "T-Con board repair",
      "LED driver & backlight",
      "Main A-board repair",
    ],
  },
  {
    slug: "commercial",
    title: "Commercial Microwave Repair",
    tagline: "Four authorized brands. Built for busy kitchens.",
    description:
      "HV circuit, mode stirrer motor, mica cover panel and membrane switch work for the commercial microwaves restaurants depend on.",
    brands: ["Menumaster", "Amana Commercial", "Sharp", "Panasonic"],
    delivery: "drop-off",
    pickup: true,
    audience: "Restaurants & food service",
    capabilities: [
      "High-voltage circuit repair",
      "Mode stirrer motor",
      "Mica waveguide cover",
      "Membrane switch matrix",
    ],
  },
  {
    slug: "audio",
    title: "Audio Equipment Repair",
    tagline: "Our deepest specialty. Analog warmth meets digital precision.",
    description:
      "BJTs, RIAA phono preamps, ESR checks, VTA and azimuth alignment. Demand is high; typical turnaround runs 1–3 months.",
    brands: ["Yamaha", "Onkyo", "Denon", "Marantz", "Pioneer"],
    delivery: "drop-off",
    audience: "Audio enthusiasts & collectors",
    capabilities: [
      "BJT / transistor-level repair",
      "RIAA phono preamp service",
      "ESR capacitor testing",
      "VTA & azimuth alignment",
    ],
  },
];

export const NAV_LINKS = [
  { label: "Repair Guides", href: "/fix" },
  { label: "Services", href: "/services" },
  { label: "Home Warranty", href: "/home-warranty" },
  { label: "Service Area", href: "/service-area" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

/**
 * Trust badges shown in the hero and on /about (all derived from verified facts).
 *
 * `href` points at the proof, so the claim is checkable at the moment it's made
 * rather than several screens away in the footer. A badge with no verifiable
 * source renders as plain text: "Samsung Authorized" is a real credential per
 * standards/company-facts.md, but no public locator URL for it is recorded
 * there, and inventing one is worse than leaving it unlinked. Add the href here
 * if the owner supplies the listing URL.
 */
export const TRUST_BADGES = [
  { label: "Samsung Authorized" },
  {
    label: "BBB A+ Accredited",
    href: BUSINESS.social.bbb,
  },
  { label: "200+ Zip Codes", href: "/service-area" },
  { label: "OEM Parts Only", href: "/faq#do-you-use-original-manufacturer-parts" },
] as const;

// Headline figures used across the site.
export const STATS = [
  { value: "1947", label: "Serving Nebraska since" },
  { value: "200+", label: "Zip codes covered" },
  { value: "13+", label: "Authorized brands" },
  { value: "A+", label: "BBB accredited rating" },
] as const;
