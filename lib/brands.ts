// Appliance brands we're authorized for, and how each one's warranty claim works.
//
// Feeds /brands, /brands/[brand] and /brands/[brand]/[appliance]. Server-only:
// never import this into a "use client" file.
//
// RULES for anything added here (lib/content-rules.ts enforces the first three):
//  - Only brands on the owner-confirmed authorized list (SERVICES appliance
//    brands). Any other brand gets "OEM parts" wording, and no page here.
//  - Every warranty step comes from the manufacturer's own page, recorded in
//    `sources` with the date it was read (`checked`). Re-read the page before
//    changing a step. Never write a coverage length or phone number from memory.
//  - No dollar figures.
//  - Coverage is the manufacturer's decision. Steps describe how to ask, never
//    what will be approved.

import type { Symptom } from "@/lib/symptoms";
import { brandApplianceRecord } from "@/lib/brand-records";

export type ApplianceSlug = "washer" | "dryer" | "refrigerator" | "dishwasher" | "range";

export interface ApplianceType {
  slug: ApplianceSlug;
  /** Singular, as it reads in a headline: "Samsung washer not working". */
  label: string;
  plural: string;
  /** Symptom slugs (lib/symptoms.ts) that belong to this appliance. */
  symptoms: string[];
}

export const APPLIANCE_TYPES: ApplianceType[] = [
  {
    slug: "washer",
    label: "Washer",
    plural: "washers",
    symptoms: ["washer-not-spinning", "washer-not-draining", "washer-leaking", "washer-noisy", "washer-wont-start", "appliance-error-code"],
  },
  {
    slug: "dryer",
    label: "Dryer",
    plural: "dryers",
    symptoms: ["dryer-not-heating", "dryer-wont-start", "dryer-noisy", "appliance-error-code"],
  },
  {
    slug: "refrigerator",
    label: "Refrigerator",
    plural: "refrigerators",
    symptoms: ["fridge-not-cooling", "fridge-leaking", "fridge-noisy", "ice-maker-not-working", "appliance-error-code"],
  },
  {
    slug: "dishwasher",
    label: "Dishwasher",
    plural: "dishwashers",
    symptoms: ["dishwasher-not-draining", "dishwasher-not-cleaning", "dishwasher-leaking", "dishwasher-wont-start", "appliance-error-code"],
  },
  {
    slug: "range",
    label: "Range",
    plural: "ranges and ovens",
    symptoms: ["range-not-heating", "appliance-error-code"],
  },
];

export interface WarrantyContact {
  label: string;
  href: string;
}

export interface Brand {
  slug: string;
  /** Display name. Must match a SERVICES appliance brand (content-rules). */
  name: string;
  /** "an" when the name is spoken with a vowel sound ("an LG"). Default "a". */
  article?: "an";
  /** The exact SERVICES brand names this page covers. */
  serviceBrands: string[];
  /** Sub-brands named on the page, owner-confirmed. */
  family?: string[];
  appliances: ApplianceSlug[];
  /** True when the same brand is also on the TV authorized list. */
  tv?: boolean;
  /** One line of extra, owner-confirmed standing. */
  credential?: string;
  warranty: {
    /** Plain-language summary of who starts the claim. */
    summary: string;
    steps: string[];
    contacts: WarrantyContact[];
    /** Manufacturer pages the steps were taken from. */
    /** The pages the steps were taken from, named for the reader. */
    sources: WarrantyContact[];
    /** ISO date the sources were last read. */
    checked: string;
  };
}

const CHECKED = "2026-12-26";

export const BRANDS: Brand[] = [
  {
    slug: "samsung",
    name: "Samsung",
    serviceBrands: ["Samsung"],
    appliances: ["washer", "dryer", "refrigerator", "dishwasher", "range"],
    tv: true,
    credential: "Samsung Established Authorized Service Center.",
    warranty: {
      summary:
        "In-warranty Samsung repairs start with Samsung. Samsung checks the coverage, then sends the job to a Samsung-authorized servicer in your area.",
      steps: [
        "Find the model code and serial number on the appliance's label.",
        "Register the product in your Samsung account. If the warranty date on file looks wrong, Samsung lets you upload your proof of purchase.",
        "Request the repair online on Samsung's service page, or call 1-800-SAMSUNG for anything you can't finish online.",
        "For in-home service, Samsung says a certified technician will call to set up a time, usually within two business days.",
      ],
      contacts: [
        { label: "Samsung repair request", href: "https://www.samsung.com/us/support/service/" },
        { label: "1-800-SAMSUNG", href: "tel:+18007267864" },
      ],
      sources: [
        { label: "Samsung service page", href: "https://www.samsung.com/us/support/service/" },
        { label: "Samsung warranty page", href: "https://www.samsung.com/us/support/warranty/" },
      ],
      checked: CHECKED,
    },
  },
  {
    slug: "lg",
    name: "LG",
    article: "an",
    serviceBrands: ["LG"],
    appliances: ["washer", "dryer", "refrigerator", "dishwasher", "range"],
    tv: true,
    warranty: {
      summary:
        "LG warranty repairs are requested through LG. LG's terms tie coverage to the original buyer and a dated proof of purchase.",
      steps: [
        "Keep the dated receipt or delivery ticket. LG's warranty terms ask for it as proof of the purchase date.",
        "Start a warranty repair online on LG's repair page: pick the product, then the symptom.",
        "Enter your address, then choose a date and time.",
      ],
      contacts: [{ label: "LG warranty repair request", href: "https://www.lg.com/us/support/repair-service/schedule-repair" }],
      sources: [
        { label: "LG repair requests", href: "https://www.lg.com/us/support/repair-service/schedule-repair" },
        { label: "LG washer warranty (PDF)", href: "https://www.lg.com/us/PDF/warranty/ha/WM/WM_1.pdf" },
      ],
      checked: CHECKED,
    },
  },
  {
    slug: "ge-appliances",
    name: "GE Appliances",
    serviceBrands: ["GE Appliances"],
    family: ["Profile", "Café", "Hotpoint"],
    appliances: ["washer", "dryer", "refrigerator", "dishwasher", "range"],
    warranty: {
      summary:
        "GE Appliances books its service through its own service brand, Bodewell. Café, Profile and Hotpoint are GE Appliances brands.",
      steps: [
        "Have the model and serial number and your proof of purchase. GE accepts a sales invoice. For an appliance that came with a new home, it accepts a builder's letter or other proof of occupancy.",
        "Schedule online at bodewell.com or by phone at 833-4BODEWELL.",
        "Own a Café or Hotpoint appliance? Their support pages send you to Bodewell too.",
      ],
      contacts: [
        { label: "Schedule GE Appliances service", href: "https://www.geappliances.com/ge/service-and-support/service.htm" },
        { label: "833-4BODEWELL", href: "tel:+18334263393" },
      ],
      sources: [
        { label: "GE Appliances service page", href: "https://www.geappliances.com/ge/service-and-support/service.htm" },
        { label: "When a GE Appliances warranty begins", href: "https://products.geappliances.com/appliance/gea-support-search-content?contentId=34492" },
        { label: "Café service page", href: "https://www.cafeappliances.com/support/schedule-service" },
        { label: "Hotpoint support", href: "https://www.hotpoint.com/appliance-support/" },
      ],
      checked: CHECKED,
    },
  },
  {
    slug: "frigidaire-electrolux",
    name: "Frigidaire & Electrolux",
    serviceBrands: ["Frigidaire", "Electrolux"],
    appliances: ["washer", "dryer", "refrigerator", "dishwasher", "range"],
    warranty: {
      summary:
        "Frigidaire and Electrolux warranty repairs are booked through Electrolux's owner service site, which checks your coverage while you book.",
      steps: [
        "Keep your receipt or payment record. Electrolux says the one-year limited warranty on most Frigidaire appliances starts on the delivery date.",
        "Book on Electrolux's service site, which checks your warranty as you book. If you have a protection plan, look for the protection plan box when you start.",
        "Bought it at Costco? Costco extends the manufacturer's warranty on major appliances to two years, so call Costco in the second year before you pay.",
      ],
      contacts: [{ label: "Book Frigidaire or Electrolux service", href: "https://owner.electrolux.com/repairs/information" }],
      sources: [
        { label: "Electrolux service booking", href: "https://owner.electrolux.com/repairs/information" },
        { label: "Costco's major appliance policy", href: "https://customerservice.costco.com/app/answers/answer_view/a_id/1213" },
        { label: "Frigidaire warranty at Costco", href: "https://www.frigidaire.com/en/costco-warranty-policy" },
      ],
      checked: CHECKED,
    },
  },
  {
    slug: "speed-queen",
    name: "Speed Queen",
    serviceBrands: ["Speed Queen"],
    appliances: ["washer", "dryer"],
    warranty: {
      summary:
        "Speed Queen looks up coverage by serial number and points owners to authorized servicers by zip code.",
      steps: [
        "Find the serial number. Speed Queen's warranty lookup uses it to tell you whether the machine is still covered.",
        "Request service on Speed Queen's support page, or call Speed Queen homeowner support at 800-552-5475.",
        "Speed Queen's Find Service tool lists authorized servicers near your zip code.",
      ],
      contacts: [
        { label: "Speed Queen support", href: "https://www.speedqueen.com/support/" },
        { label: "800-552-5475", href: "tel:+18005525475" },
      ],
      sources: [
        { label: "Speed Queen support", href: "https://www.speedqueen.com/support/" },
      ],
      checked: CHECKED,
    },
  },
  {
    slug: "haier",
    name: "Haier",
    serviceBrands: ["Haier"],
    appliances: ["washer", "dryer", "refrigerator"],
    warranty: {
      summary:
        "Haier says its major-appliance warranty covers the parts and labor needed to correct a defect during the warranty period. Haier decides what is covered, so start with Haier.",
      steps: [
        "Have the model and serial number ready before you call.",
        "Check your model's manual for how long it is covered. Haier's warranty page gives no single length for its major appliances.",
        "Schedule on Haier's US support site or call 1-877-337-3639.",
      ],
      contacts: [
        { label: "Haier service", href: "https://www.haierappliances.com/support/support-content/34904" },
        { label: "1-877-337-3639", href: "tel:+18773373639" },
      ],
      sources: [
        { label: "Haier warranty coverage", href: "https://www.haierappliances.com/support/support-content/34904" },
      ],
      checked: CHECKED,
    },
  },
  {
    slug: "midea",
    name: "Midea",
    serviceBrands: ["Midea"],
    appliances: ["washer", "dryer", "refrigerator", "dishwasher", "range"],
    warranty: {
      summary:
        "Midea says its US warranty service is provided only by authorized Midea service providers, and that proof of purchase is required.",
      steps: [
        "Read the troubleshooting section of your manual first. Midea asks owners to do that before contacting them.",
        "Have your proof of purchase, the model and serial number, and a short description of the problem.",
        "Contact Midea customer service at 1-866-646-4332, by email, or through Midea's US support page. Ask what you'd pay: some Midea warranties leave out labor or the diagnostic.",
      ],
      contacts: [
        { label: "Midea US support", href: "https://www.midea.com/us/support" },
        { label: "1-866-646-4332", href: "tel:+18666464332" },
      ],
      sources: [
        { label: "Midea two-year refrigerator warranty (PDF)", href: "https://www.midea.com/content/dam/midea-aem/us/refrigerators/french-door/mrf29d6ast/Midea-Refrigerator-2-Year-Warranty-Guide.pdf" },
        { label: "Midea dual-ice refrigerator warranty (PDF)", href: "https://www.midea.com/content/dam/midea-aem/us/refrigerators/full-size-refrigerators/midea-29-3-cu--ft--standard-depth-dual-ice-3-door-french-door-/warranty-guide.pdf" },
      ],
      checked: CHECKED,
    },
  },
  {
    slug: "fisher-paykel",
    name: "Fisher & Paykel",
    serviceBrands: ["Fisher & Paykel"],
    appliances: ["refrigerator", "dishwasher", "range"],
    warranty: {
      summary:
        "Fisher & Paykel's US terms describe a two-year manufacturer's warranty on its appliances. Claims go through its customer care team.",
      steps: [
        "Have the model and serial number and proof of your purchase date.",
        "Call Fisher & Paykel customer care at 1-888-936-7872 or email the US customer care team.",
        "Or book a technician from the help and support page on Fisher & Paykel's US site.",
      ],
      contacts: [
        { label: "Fisher & Paykel warranty", href: "https://www.fisherpaykel.com/us/help-and-support/warranty-information" },
        { label: "1-888-936-7872", href: "tel:+18889367872" },
      ],
      sources: [
        { label: "Fisher & Paykel warranty information", href: "https://www.fisherpaykel.com/us/help-and-support/warranty-information" },
        { label: "Fisher & Paykel help and support", href: "https://www.fisherpaykel.com/us/help-and-support" },
      ],
      checked: CHECKED,
    },
  },
  {
    slug: "kenmore",
    name: "Kenmore",
    serviceBrands: ["Kenmore"],
    appliances: ["washer", "dryer", "refrigerator", "dishwasher", "range"],
    warranty: {
      summary:
        "Kenmore's warranty statements ask for proof of the original sale. Terms vary by appliance.",
      steps: [
        "Find your proof of the original sale. Kenmore's warranty statements require it for coverage.",
        "Have the model and serial number ready.",
        "For a washer, dryer, refrigerator, dishwasher or range, call 1-844-553-6667 before you move it, and ask whether the claim goes through the store that sold it. Kenmore's statements send owners back to that store. Kenmore lists other numbers for freezers, microwaves and compact refrigerators.",
      ],
      contacts: [
        { label: "Kenmore warranty statements", href: "https://www.kenmore.com/warranty-information/" },
        { label: "1-844-553-6667", href: "tel:+18445536667" },
      ],
      sources: [
        { label: "Kenmore warranty statements", href: "https://www.kenmore.com/warranty-information/" },
      ],
      checked: CHECKED,
    },
  },
];

export const brandBySlug = (slug: string) => BRANDS.find((b) => b.slug === slug);
export const applianceBySlug = (slug: string) => APPLIANCE_TYPES.find((a) => a.slug === slug);

/** Appliances of a brand that have their own page (a ticket record, see lib/brand-records.ts). */
export function appliancePagesFor(brand: Brand): ApplianceSlug[] {
  return brand.appliances.filter((a) => brandApplianceRecord(brand.slug, a));
}

/** Every brand × appliance pair that gets its own page. */
export function brandAppliancePairs(): { brand: Brand; appliance: ApplianceType }[] {
  return BRANDS.flatMap((brand) =>
    appliancePagesFor(brand).map((slug) => ({ brand, appliance: applianceBySlug(slug)! })),
  );
}

/** "Washer won't spin" -> "Samsung washer won't spin". Labels that don't open
 *  with the appliance ("Dishes come out dirty") keep it as a prefix instead. */
export function brandedLabel(brand: Brand, appliance: ApplianceType, symptom: Symptom): string {
  if (symptom.slug === "appliance-error-code") {
    return `${brand.name} ${appliance.label.toLowerCase()} showing an error code`;
  }
  const lower = symptom.label.charAt(0).toLowerCase() + symptom.label.slice(1);
  const opensWithAppliance = /^(washer|dryer|refrigerator|dishwasher|range|ice maker)/i.test(symptom.label);
  return opensWithAppliance
    ? `${brand.name} ${lower}`
    : `${brand.name} ${appliance.label.toLowerCase()}: ${lower}`;
}

/** The symptoms for one appliance, in the order APPLIANCE_TYPES lists them. */
export function symptomsFor(appliance: ApplianceType, all: Symptom[]): Symptom[] {
  return appliance.symptoms
    .map((slug) => all.find((s) => s.slug === slug))
    .filter((s): s is Symptom => Boolean(s));
}

/** Plain list for one sentence: "washers, dryers and refrigerators". */
/** "a Samsung", "an LG": the name with the article it's spoken with. */
export function withArticle(brand: Pick<Brand, "name" | "article">): string {
  return `${brand.article ?? "a"} ${brand.name}`;
}

export function joinList(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/**
 * The brand hints Triage needs, flattened on the server so this file never
 * ships to the browser. "samsung washer not spinning" still matches the symptom
 * through symptomCandidates(); the hint adds "we're authorized for Samsung" and
 * a link to /brands/samsung/washer.
 */
export interface TriageBrandHint {
  name: string;
  /** Lowercase whole-word phrases that name the brand in a query. */
  aliases: string[];
  service: "appliance" | "tv";
  /** Brand page (appliance) or the service page (TV). */
  href: string;
  /** Appliance pages that exist for this brand. */
  appliances?: ApplianceSlug[];
}

const EXTRA_ALIASES: Record<string, string[]> = {
  "ge-appliances": ["ge"],
  "fisher-paykel": ["fisher paykel", "fisher and paykel"],
  "frigidaire-electrolux": [],
};

export function triageBrandHints(tvBrands: string[]): {
  hints: TriageBrandHint[];
  applianceOf: Record<string, ApplianceSlug>;
} {
  const appliance: TriageBrandHint[] = BRANDS.map((b) => ({
    name: b.name,
    aliases: [...b.serviceBrands, ...(b.family ?? []), ...(EXTRA_ALIASES[b.slug] ?? [])].map((a) => a.toLowerCase()),
    service: "appliance",
    href: `/brands/${b.slug}`,
    appliances: appliancePagesFor(b),
  }));
  const tv: TriageBrandHint[] = tvBrands.map((name) => ({
    name,
    aliases: [name.toLowerCase()],
    service: "tv",
    href: "/tv",
  }));
  // A symptom that names one appliance links straight to the brand × appliance
  // page. The generic error-code symptom spans all of them, so it doesn't.
  const applianceOf: Record<string, ApplianceSlug> = {};
  for (const a of APPLIANCE_TYPES) {
    for (const s of a.symptoms) if (s !== "appliance-error-code") applianceOf[s] = a.slug;
  }
  return { hints: [...appliance, ...tv], applianceOf };
}
