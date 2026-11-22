// "Where did you buy it?" Retailer protection plans and who handles the claim.
//
// Feeds /bought-at and /bought-at/[retailer]. Server-only.
//
// RULES (owner + legal):
//  - Store names are used only to say where an appliance was bought. Metro is
//    an independent shop: never imply a partnership, endorsement or that a
//    retailer sends us its work. Every page renders RETAILER_DISCLAIMER.
//  - `partner: true` only when the plan's administrator is one of the warranty
//    providers we repair for (lib/content-rules.ts checks this against
//    PARTNER_PROVIDERS). Otherwise the page says the administrator assigns the
//    repair company and stops there.
//  - Never name a plan administrator we don't work with. If one isn't in
//    PARTNER_PROVIDERS, describe the claim route without the company's name.
//  - Every claim step traces to `sources`, read on `checked`. No dollar figures.

export const RETAILER_DISCLAIMER =
  "Metro TV & Appliances is an independent repair shop. We aren't affiliated with or endorsed by any retailer named here. Store names are used only to describe where an appliance was bought.";

/** Warranty providers we repair for, as they may appear on a retailer's plan. */
export const PARTNER_PROVIDERS = ["Allstate", "SquareTrade", "Asurion"] as const;

/**
 * How often a store shows up as "where it was bought" on our own tickets
 * (the ticket export described in lib/field-notes.ts SOURCE). Aggregate counts
 * only. Only stores with 20+ tickets get a record (content-rules checks every
 * published number). Most tickets leave the field blank, so a missing record
 * means "not enough data", never "we don't see this store".
 */
export interface RetailerRecord {
  /** Size band (lib/shares.ts) of 2025 tickets naming this store. Internal. */
  tickets: number;
  /** Share (0-1) of those tickets per appliance, only rows with 20+ tickets. */
  byAppliance: { label: string; share: number }[];
  /** One hand-written line on what the count shows. No quality claims. */
  line: string;
}

export interface Retailer {
  slug: string;
  name: string;
  /** What the store calls its plan. */
  planName?: string;
  /** Who administers the plan, when it's a provider we work with. */
  provider?: (typeof PARTNER_PROVIDERS)[number];
  partner: boolean;
  /** One plain sentence: how a claim on this store's plan starts. */
  summary: string;
  /** Lead-in to the claim steps, specific to this store. */
  claimLede: string;
  steps: string[];
  contacts: { label: string; href: string }[];
  /** Short, retailer-specific context. */
  note?: string;
  record?: RetailerRecord;
  sources: string[];
  checked: string;
}

const CHECKED = "2026-10-10";

export const RETAILERS: Retailer[] = [
  {
    slug: "home-depot",
    name: "The Home Depot",
    planName: "Home Depot Protection Plan",
    provider: "Allstate",
    partner: true,
    summary:
      "Home Depot Protection Plans are administered and serviced by SquareTrade, an Allstate company. Allstate (SquareTrade) is one of the warranty providers we repair for.",
    claimLede:
      "A Home Depot plan sits behind the manufacturer's warranty, so the date on your Merchandise & Service Summary decides who you call.",
    steps: [
      "Still inside the manufacturer's warranty? SquareTrade sends those problems back to the manufacturer, and for the brands we're authorized for, the manufacturer can send the repair to us.",
      "Once that warranty ends, file the claim with SquareTrade online or at 833-763-0688.",
      "For a major appliance, SquareTrade asks for the Order Number from your Merchandise & Service Summary rather than the item receipt, so find that first.",
    ],
    contacts: [
      { label: "Home Depot plan claims (SquareTrade)", href: "https://www.squaretrade.com/thd/" },
      { label: "833-763-0688", href: "tel:+18337630688" },
    ],
    sources: ["https://www.squaretrade.com/thd/"],
    checked: CHECKED,
  },
  {
    slug: "costco",
    name: "Costco",
    planName: "Allstate Protection Plan",
    provider: "Allstate",
    partner: true,
    summary:
      "The appliance protection plans sold on Costco.com are Allstate plans. Costco's support pages send members to Allstate for claims.",
    claimLede:
      "Costco buyers can get more manufacturer coverage than shoppers elsewhere, so check the brand's Costco terms before you touch the plan.",
    steps: [
      "Look up the brand's Costco warranty first. Electrolux, for example, adds a year to the one-year part of its Frigidaire limited warranty for Costco buyers.",
      "Bought an Allstate plan at checkout? File the claim with Allstate; Costco's product support pages walk members through it.",
      "Your Costco receipt or online order history is the proof of purchase for both the brand warranty and the plan, so keep it handy.",
    ],
    contacts: [{ label: "Costco protection plan help", href: "https://productsupport.costco.com/customer/article/allstateprotectionplanfaqs" }],
    sources: [
      "https://productsupport.costco.com/customer/article/allstateprotectionplanfaqs",
      "https://www.frigidaire.com/en/costco-warranty-policy",
    ],
    checked: CHECKED,
  },
  {
    slug: "nebraska-furniture-mart",
    name: "Nebraska Furniture Mart",
    provider: "Allstate",
    partner: true,
    summary:
      "Allstate's own NFM page says the store's protection plans are administered and serviced by SquareTrade, an Allstate company, one of the warranty providers we repair for.",
    claimLede:
      "NFM major-appliance plans carry a few extras beyond the repair itself, so read yours before you file.",
    steps: [
      "During the manufacturer's warranty (usually 90 days to a year, per Allstate), a covered problem is referred to the manufacturer. For the brands we're authorized for, that repair can come to us.",
      "After that, file online on Allstate's NFM claim page. Your receipt is required, and Allstate asks you to have the appliance with you.",
      "If a refrigerator or freezer failure spoils food, most NFM major-appliance plans include a spoiled-food benefit. Mention it when you file.",
      "Most of those plans also include a laundry-service benefit if a washer or dryer can't be fixed within 14 days of the first on-site visit.",
    ],
    contacts: [{ label: "NFM plan claims (Allstate)", href: "https://www.squaretrade.com/nfm" }],
    record: {
      tickets: 20,
      byAppliance: [],
      line: "Nebraska Furniture Mart purchases come up on our tickets regularly, refrigerators and washers most often. It records where an appliance was bought, not how well anything holds up.",
    },
    sources: ["https://www.squaretrade.com/nfm"],
    checked: CHECKED,
  },
  {
    slug: "menards",
    name: "Menards",
    provider: "Allstate",
    partner: true,
    summary:
      "Allstate's own Menards page says the plans are administered and serviced by SquareTrade, an Allstate company, one of the warranty providers we repair for.",
    claimLede:
      "Menards plans have a few deadlines worth knowing, starting with the day you bought the appliance.",
    steps: [
      "No plan yet? Allstate gives you 90 days from the appliance's purchase date to add one.",
      "While the manufacturer's warranty runs, Allstate refers covered problems to the manufacturer. For the brands we're authorized for, the manufacturer can send that repair to us.",
      "After that, file online on Allstate's Menards claim page with your receipt. Allstate may ask for the serial number.",
      "For in-home service, Allstate wants you at the appliance for troubleshooting during the claim, so file from home.",
    ],
    contacts: [{ label: "Menards plan claims (Allstate)", href: "https://www.squaretrade.com/menards/" }],
    sources: ["https://www.squaretrade.com/menards/"],
    checked: CHECKED,
  },
  {
    slug: "lowes",
    name: "Lowe's",
    planName: "Lowe's Protection Plan",
    partner: false,
    summary:
      "Lowe's Protection Plan claims are filed on Lowe's claims site. The plan's administrator chooses the repair company.",
    claimLede:
      "With a Lowe's plan, who fixes it depends on whether the manufacturer's warranty has run out.",
    steps: [
      "Inside the manufacturer's warranty, the manufacturer handles it. For the brands we're authorized for, it can send that warranty repair to us.",
      "After that, file the plan claim at claims.lowesprotect.com using the phone number or email on the plan; the administrator picks the shop.",
      "No plan, or a problem the plan won't cover? You can call us directly and pay out of pocket.",
    ],
    contacts: [{ label: "Lowe's plan claims", href: "https://www.lowes.com/l/help/lowes-protection-plan" }],
    record: {
      tickets: 50,
      byAppliance: [
        { label: "Refrigerators", share: 0.35 },
        { label: "Washers", share: 0.31 },
      ],
      line: "In our 2025 sample, Lowe's was the store our tickets named most often, and refrigerators and washers lead its list.",
    },
    sources: ["https://www.lowes.com/l/help/lowes-protection-plan"],
    checked: CHECKED,
  },
  {
    slug: "best-buy",
    name: "Best Buy",
    planName: "Geek Squad Protection",
    partner: false,
    summary:
      "Geek Squad Protection claims go through Best Buy. The plan's administrator chooses the repair company.",
    claimLede:
      "Best Buy sells both appliances and TVs, and either one can fall under the brand's warranty before Geek Squad Protection kicks in.",
    steps: [
      "In the first year, problems the manufacturer covers go to the manufacturer. That includes Samsung and LG appliances and TVs, which we're authorized for.",
      "After that, start the Geek Squad Protection claim with Best Buy or Geek Squad; the administrator chooses the repair company.",
      "Paying for it yourself? Call us directly. TVs come to our Lincoln shop; appliances are fixed in your home.",
    ],
    contacts: [{ label: "Geek Squad Protection help", href: "https://www.bestbuy.com/GSPFAQ" }],
    sources: ["https://www.bestbuy.com/GSPFAQ"],
    checked: CHECKED,
  },
  {
    slug: "ferguson",
    name: "Ferguson",
    partner: false,
    summary:
      "Ferguson's Bath, Kitchen & Lighting Gallery in Omaha sells premium appliances. Warranty repair on them goes through the appliance's manufacturer.",
    claimLede:
      "Ferguson doesn't sit between you and the repair: for a showroom appliance, the claim goes straight to the brand.",
    steps: [
      "Find the brand, model and serial number, and your Ferguson invoice for the purchase date.",
      "Start the warranty claim with the manufacturer. For the brands we're authorized for, the manufacturer can send that work to us.",
      "Out of warranty, or a brand we aren't authorized for? We repair it with OEM parts. Call us directly.",
    ],
    contacts: [{ label: "Ferguson Omaha showroom", href: "https://www.fergusonhome.com/showroom/branch/omaha-ne-showroom-2715" }],
    note: "We see a lot of appliances bought through Ferguson, especially high-end kitchen and laundry pieces.",
    sources: ["https://www.fergusonhome.com/showroom/branch/omaha-ne-showroom-2715"],
    checked: CHECKED,
  },
];

export const retailerBySlug = (slug: string) => RETAILERS.find((r) => r.slug === slug);
