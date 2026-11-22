// Service-area facts — single source of truth for location coverage.
// Mirrors standards/company-facts.md ("Service area") and the verified zip list.
//
// IMPORTANT: this data is rendered as static, server-side HTML on
// /service-area so search crawlers can reach every city, county and zip
// without executing JS. Keep it copy-safe (advertising language, no
// definitive guarantees) and edit coverage here, not in components.
//
import type { ApplianceSlug } from "@/lib/brands";

// In-home appliance service only — TV, audio and commercial microwave
// work is done at the Lincoln shop regardless of zip (commercial microwaves
// can be picked up; see SERVICES pickup).

export interface ZipRegion {
  /** Display name for the region heading. */
  name: string;
  /** Two-letter state code. */
  state: "NE" | "IA";
  /** Short, benefit-led description of what the region covers. */
  description: string;
  /** Covered zip codes within this region. */
  zips: string[];
}

export const ZIP_REGIONS: ZipRegion[] = [
  {
    name: "Lincoln (city)",
    state: "NE",
    description: "Every Lincoln zip code, our home base since 1947.",
    zips: [
      "68501", "68502", "68503", "68504", "68505", "68506", "68507", "68508",
      "68509", "68510", "68512", "68514", "68516", "68517", "68520", "68521",
      "68522", "68523", "68524", "68526", "68527", "68528", "68529", "68531",
      "68532", "68542", "68544", "68572", "68583", "68588",
    ],
  },
  {
    name: "Lincoln metro & surrounding communities",
    state: "NE",
    description: "The towns and rural routes ringing Lincoln.",
    zips: [
      "68401", "68402", "68403", "68404", "68405", "68407", "68409", "68410",
      "68413", "68417", "68418", "68419", "68422", "68423", "68424", "68428",
      "68430", "68434", "68438", "68443", "68444", "68445", "68446", "68448",
      "68453", "68454", "68455", "68460", "68461", "68462", "68463", "68464",
      "68465", "68467",
    ],
  },
  {
    name: "Omaha (city)",
    state: "NE",
    description: "Greater Omaha, east to the Missouri River.",
    zips: [
      "68101", "68102", "68103", "68104", "68105", "68106", "68107", "68108",
      "68109", "68110", "68111", "68112", "68114", "68116", "68117", "68118",
      "68119", "68120", "68122", "68123", "68124", "68127", "68128", "68130",
      "68131", "68132", "68133", "68134", "68135", "68136", "68137", "68138",
      "68139", "68142", "68144", "68145", "68147", "68152", "68154", "68155",
      "68157", "68164", "68172", "68175", "68176", "68178", "68179", "68180",
      "68181", "68182", "68183", "68197", "68198",
    ],
  },
  {
    name: "Omaha metro & eastern suburbs",
    state: "NE",
    description: "The Sarpy, Saunders and Washington county suburbs around Omaha.",
    zips: [
      "68002", "68003", "68005", "68007", "68008", "68009", "68010", "68014",
      "68015", "68016", "68017", "68018", "68022", "68023", "68025", "68026",
      "68028", "68033", "68034", "68036", "68037", "68040", "68041", "68042",
      "68046", "68048", "68050", "68054", "68056", "68058", "68059", "68064",
      "68065", "68066", "68068", "68069", "68070", "68073",
    ],
  },
  {
    name: "Council Bluffs",
    state: "IA",
    description: "Council Bluffs and the surrounding western Iowa communities.",
    zips: [
      "51501", "51502", "51503", "51510", "51526", "51534", "51542", "51548",
      "51551", "51561", "51576",
    ],
  },
  {
    name: "Southeast Nebraska",
    state: "NE",
    description: "Crete, Hickman, Beatrice, Eagle, Bennet and the smaller towns near them.",
    zips: [
      "68301", "68304", "68307", "68310", "68313", "68314", "68316", "68317",
      "68319", "68320", "68321", "68324", "68328", "68329", "68330", "68331",
      "68332", "68333", "68336", "68338", "68339", "68341", "68343", "68344",
      "68346", "68347", "68348", "68349", "68351", "68354", "68357", "68358",
      "68359", "68360", "68364", "68366", "68368", "68371", "68372", "68379",
      "68382",
    ],
  },
  {
    name: "North & central Nebraska",
    state: "NE",
    description: "Communities along the corridor toward central Nebraska.",
    zips: ["68621", "68626", "68635", "68648", "68649"],
  },
  {
    name: "Grand Island",
    state: "NE",
    description: "Grand Island and the central Nebraska towns nearby.",
    zips: ["68801", "68802", "68803", "68810", "68818", "68832", "68841", "68843", "68865"],
  },
];

/** Flat list of every covered zip — handy for counts and lookups. */
export const COVERED_ZIPS: string[] = ZIP_REGIONS.flatMap((r) => r.zips);

/** Total covered zip codes (advertised as "200+"). */
export const COVERED_ZIP_COUNT = COVERED_ZIPS.length;

export interface ServedPlace {
  name: string;
  state: "NE" | "IA";
  /** City-center coordinates (public geographic data) for schema.org geo. */
  geo?: { lat: number; lng: number };
}

/** Cities called out by name (schema.org areaServed + on-page list). */
export const SERVED_CITIES: ServedPlace[] = [
  { name: "Lincoln", state: "NE", geo: { lat: 40.8136, lng: -96.7026 } },
  { name: "Omaha", state: "NE", geo: { lat: 41.2565, lng: -95.9345 } },
  { name: "Grand Island", state: "NE", geo: { lat: 40.9264, lng: -98.342 } },
  { name: "Council Bluffs", state: "IA", geo: { lat: 41.2619, lng: -95.8608 } },
  { name: "Nebraska City", state: "NE", geo: { lat: 40.6767, lng: -95.8589 } },
  { name: "Ashland", state: "NE", geo: { lat: 41.0397, lng: -96.3686 } },
  { name: "Seward", state: "NE", geo: { lat: 40.9069, lng: -97.0989 } },
  { name: "Crete", state: "NE", geo: { lat: 40.6278, lng: -96.9614 } },
  { name: "Beatrice", state: "NE", geo: { lat: 40.2681, lng: -96.747 } },
];

/** Counties called out by name (schema.org areaServed + on-page list). */
export const SERVED_COUNTIES: ServedPlace[] = [
  { name: "Lancaster County", state: "NE" },
  { name: "Douglas County", state: "NE" },
  { name: "Saunders County", state: "NE" },
  { name: "Cass County", state: "NE" },
  { name: "Saline County", state: "NE" },
];

/**
 * Local area pages (/service-area/[area]). One page per *distinct* area, not
 * per town or zip: near-identical per-town pages are the doorway-page pattern
 * Google demotes. Don't add one without real, area-specific facts to put on it.
 *
 * `record` comes from a sample of our 2025 repairs (lib/field-notes.ts SOURCE,
 * lib/shares.ts), handled the same way: aggregate numbers and hand-written lines only, never
 * the export itself. A ticket counts for an area when its zip is in one of the
 * area's ZIP_REGIONS lists and it was booked as an in-home service call.
 * lib/content-rules.ts enforces the under-20 rule on every published count.
 */
export interface AreaRecord {
  /** Size band (lib/shares.ts) of 2025 in-home calls in this area. Internal. */
  visits: number;
  /** Projected in-home visits a year (May-Dec 2025 x 12/8), stored already rounded. */
  pace: number;
  /** Share (0-1) of visits per appliance, only where that appliance had 20+ visits. */
  byAppliance: { appliance: ApplianceSlug; share: number }[];
  /** Towns (never addresses) with 5+ visits in 2025, most visited first. */
  towns: string[];
  /** One hand-written line on what the mix shows. Softened, no brand claims. */
  mix: string;
  /** A past scheduling pattern, only where one is real. Never a promise. */
  pattern?: string;
}

export interface ServiceAreaPage {
  slug: string;
  /** Headline name: "Lincoln". */
  name: string;
  state: "NE" | "IA";
  /** ZIP_REGIONS names this page covers. */
  regions: string[];
  /** SERVED_CITIES names on this page (the first one sets the distance). */
  cities: string[];
  counties: string[];
  /**
   * Which in-home diagnostic tier applies (FAQ #what-does-a-diagnostic-cost).
   * `undefined` = not confirmed for this area; the page says we confirm it
   * when you book.
   */
  rate?: "lincoln-omaha" | "extended";
  /** One owner-safe line about this area. Facts only. */
  intro: string;
  record: AreaRecord;
}

export const SERVICE_AREA_PAGES: ServiceAreaPage[] = [
  {
    slug: "lincoln",
    name: "Lincoln",
    state: "NE",
    regions: ["Lincoln (city)", "Lincoln metro & surrounding communities"],
    cities: ["Lincoln", "Nebraska City", "Seward"],
    counties: ["Lancaster County"],
    rate: "lincoln-omaha",
    intro:
      "Our shop is on North Cotner Blvd, so Lincoln is home base. In-home visits also reach the towns around it, from Waverly and Raymond out to Nebraska City, Seward and Wilber.",
    record: {
      visits: 50,
      pace: 1100,
      byAppliance: [
        { appliance: "refrigerator", share: 0.31 },
        { appliance: "washer", share: 0.25 },
        { appliance: "dishwasher", share: 0.14 },
        { appliance: "range", share: 0.13 },
        { appliance: "dryer", share: 0.13 },
      ],
      towns: ["Lincoln", "Nebraska City", "Waverly", "Raymond", "Seward", "Roca", "Palmyra", "Wilber", "Union", "Sterling", "Milford"],
      mix: "Refrigerators are the most common Lincoln-area call in our 2025 sample, with washers next. Dishwashers come up less often here than in Omaha.",
      pattern: "About a third of Lincoln visits in our 2025 sample fell on a Monday. That's how the schedule has run, not a booking rule.",
    },
  },
  {
    slug: "omaha",
    name: "Omaha",
    state: "NE",
    regions: ["Omaha (city)", "Omaha metro & eastern suburbs"],
    cities: ["Omaha", "Ashland"],
    counties: ["Douglas County"],
    rate: "lincoln-omaha",
    intro:
      "Omaha and Lincoln are our two busiest in-home areas. Most Omaha-area visits are in the city itself, then Fremont, Papillion, Bellevue and Elkhorn, out to Blair, Wahoo and Gretna.",
    record: {
      visits: 50,
      pace: 1000,
      byAppliance: [
        { appliance: "refrigerator", share: 0.26 },
        { appliance: "dishwasher", share: 0.23 },
        { appliance: "washer", share: 0.22 },
        { appliance: "range", share: 0.12 },
        { appliance: "dryer", share: 0.10 },
      ],
      towns: ["Omaha", "Fremont", "Papillion", "Bellevue", "Elkhorn", "Plattsmouth", "Bennington", "Ashland", "Blair", "Wahoo", "Gretna", "Ceresco", "Valley", "Yutan", "Valparaiso", "Cedar Bluffs", "Louisville", "Weston"],
      mix: "No single appliance dominates in Omaha: refrigerators, dishwashers and washers each made up roughly a quarter of visits in our 2025 sample.",
      pattern: "Mondays were the busiest Omaha day in our 2025 sample, with more than a quarter of visits. That's a past pattern, not a booking rule.",
    },
  },
  {
    slug: "council-bluffs",
    name: "Council Bluffs",
    state: "IA",
    regions: ["Council Bluffs"],
    cities: ["Council Bluffs"],
    counties: [],
    intro:
      "Across the Missouri River in Iowa: Council Bluffs itself, plus Glenwood, Carter Lake, Underwood and Crescent. It's the one area where we cross a state line.",
    record: {
      visits: 50,
      pace: 150,
      byAppliance: [
        { appliance: "dishwasher", share: 0.29 },
        { appliance: "refrigerator", share: 0.28 },
        { appliance: "washer", share: 0.25 },
      ],
      towns: ["Council Bluffs", "Glenwood", "Underwood", "Carter Lake", "McClelland", "Crescent"],
      mix: "Dishwashers, refrigerators and washers were nearly tied as Council Bluffs calls in our 2025 sample, each about a quarter of visits.",
      pattern: "More than half of the Council Bluffs visits in our 2025 sample fell on a Monday or a Wednesday. That's how the route has run, so ask when you call.",
    },
  },
  {
    slug: "grand-island",
    name: "Grand Island",
    state: "NE",
    regions: ["Grand Island", "North & central Nebraska"],
    cities: ["Grand Island"],
    counties: [],
    rate: "extended",
    intro:
      "Our farthest regular stop, out west along I-80. Most visits are in Grand Island itself, with a few in Aurora and North Bend.",
    record: {
      visits: 50,
      pace: 130,
      byAppliance: [
        { appliance: "refrigerator", share: 0.26 },
        { appliance: "washer", share: 0.26 },
      ],
      towns: ["Grand Island", "North Bend", "Aurora"],
      mix: "Grand Island has the smallest sample of the five areas, so read the mix loosely: refrigerators and washers lead, and the rest is spread across ranges, dishwashers and dryers.",
    },
  },
  {
    slug: "southeast-nebraska",
    name: "Southeast Nebraska",
    state: "NE",
    regions: ["Southeast Nebraska"],
    cities: ["Crete", "Beatrice"],
    counties: [],
    intro:
      "A ring of smaller towns past Lincoln's edge. Hickman, Crete, Beatrice, Eagle and Bennet lead our 2025 visits, with Firth, Garland and Davey behind them.",
    record: {
      visits: 50,
      pace: 190,
      byAppliance: [
        { appliance: "refrigerator", share: 0.34 },
        { appliance: "washer", share: 0.33 },
      ],
      towns: ["Hickman", "Crete", "Beatrice", "Eagle", "Bennet", "Firth", "Garland", "Davey"],
      mix: "Refrigerators and washers made up about two-thirds of southeast Nebraska calls in our 2025 sample, a more concentrated mix than in our other areas.",
    },
  },
];

export const serviceAreaBySlug = (slug: string) => SERVICE_AREA_PAGES.find((a) => a.slug === slug);

/** Every zip a local page covers. */
export function zipsForArea(area: ServiceAreaPage): string[] {
  return ZIP_REGIONS.filter((r) => area.regions.includes(r.name)).flatMap((r) => r.zips);
}

/** The local page that covers a zip, if any. Used by the visitor-location line. */
export function areaForZip(zip: string): ServiceAreaPage | undefined {
  const region = ZIP_REGIONS.find((r) => r.zips.includes(zip));
  return region && SERVICE_AREA_PAGES.find((a) => a.regions.includes(region.name));
}

/** The local page for a city name, case-insensitive. */
export function areaForCity(city: string): ServiceAreaPage | undefined {
  const c = city.trim().toLowerCase();
  return SERVICE_AREA_PAGES.find((a) => a.cities.some((n) => n.toLowerCase() === c));
}

/** Straight-line miles between two points (haversine), rounded to 5. */
export function milesBetween(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const R = 3958.8;
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return Math.round((2 * R * Math.asin(Math.sqrt(h))) / 5) * 5;
}
