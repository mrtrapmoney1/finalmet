// Service-area facts — single source of truth for location coverage.
// Mirrors standards/company-facts.md ("Service area") and the verified zip list.
//
// IMPORTANT: this data is rendered as static, server-side HTML on
// /service-area so search crawlers can reach every city, county and zip
// without executing JS. Keep it copy-safe (advertising language, no
// definitive guarantees) and edit coverage here, not in components.
//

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
 * No figures here. What we see in our records is stated for all calls together
 * (lib/in-home-mix.ts), never by town, zip or area (owner rule, 2026-12-26), and
 * towns are never ranked. lib/content-rules.ts fails the build on either.
 */
export interface GasEmergency {
  /** The place this company serves with natural gas, as its own site says. */
  place: string;
  company: string;
  phone: string;
  /** The company's own page with the number. Read 2026-12-26. */
  href: string;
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
  /** The search description, written for this area. */
  description: string;
  /** Towns we come to: the area's own town first, then A to Z. Never by how often. */
  towns: string[];
  /** Left out where we haven't confirmed which gas company serves the area. */
  gas?: GasEmergency;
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
    description:
      "In-home washer, dryer, refrigerator, dishwasher and range repair in Lincoln, Waverly, Seward and Nebraska City, from our shop on North Cotner Blvd.",
    towns: ["Lincoln", "Milford", "Nebraska City", "Palmyra", "Raymond", "Roca", "Seward", "Sterling", "Union", "Waverly", "Wilber"],
    gas: {
      place: "Lincoln",
      company: "Black Hills Energy",
      phone: "888-890-5554",
      href: "https://www.blackhillsenergy.com/safety/what-do-if-you-smell-natural-gas",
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
      "We come to homes in Omaha, Papillion, Bellevue and Elkhorn, and out to Fremont, Blair, Wahoo and Plattsmouth. You don't bring the appliance anywhere.",
    description:
      "In-home washer, dryer, refrigerator, dishwasher and range repair in Omaha, Papillion, Bellevue, Elkhorn, Fremont and nearby towns. Authorized for 10 brands.",
    towns: ["Omaha", "Ashland", "Bellevue", "Bennington", "Blair", "Cedar Bluffs", "Ceresco", "Elkhorn", "Fremont", "Gretna", "Louisville", "Papillion", "Plattsmouth", "Valley", "Valparaiso", "Wahoo", "Weston", "Yutan"],
    gas: {
      place: "Omaha",
      company: "Metropolitan Utilities District (M.U.D.)",
      phone: "402-554-7777",
      href: "https://www.mudomaha.com/safety/",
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
      "Council Bluffs and the Iowa towns around it: Glenwood, Underwood and Crescent, plus Carter Lake, which sits on the Omaha side of the Missouri River. It's the one area where we cross a state line.",
    description:
      "In-home washer, dryer, refrigerator, dishwasher and range repair in Council Bluffs, Glenwood, Underwood, Crescent and Carter Lake, Iowa.",
    towns: ["Council Bluffs", "Carter Lake", "Crescent", "Glenwood", "Underwood"],
    gas: {
      place: "Council Bluffs",
      company: "Black Hills Energy",
      phone: "888-890-5554",
      href: "https://www.blackhillsenergy.com/safety/what-do-if-you-smell-natural-gas",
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
      "Our farthest regular stop, out west along I-80. We come to homes in Grand Island and Aurora, and to North Bend.",
    description:
      "In-home washer, dryer, refrigerator, dishwasher and range repair in Grand Island, Aurora and North Bend. We come to you from our Lincoln shop.",
    towns: ["Grand Island", "Aurora", "North Bend"],
    gas: {
      place: "Grand Island",
      company: "NorthWestern Energy",
      phone: "800-245-6977",
      href: "https://www.northwesternenergy.com/safety/natural-gas-propane-safety/natural-gas-emergency",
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
      "The smaller towns past Lincoln's edge: Beatrice, Crete, Hickman, Eagle and Bennet, plus Firth, Garland and Davey.",
    description:
      "In-home washer, dryer, refrigerator, dishwasher and range repair in Beatrice, Crete, Hickman, Eagle, Bennet and other southeast Nebraska towns.",
    towns: ["Beatrice", "Bennet", "Crete", "Davey", "Eagle", "Firth", "Garland", "Hickman"],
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
