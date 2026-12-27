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

import type { WarrantyContact } from "@/lib/brands";

export const RETAILER_DISCLAIMER =
  "Metro TV & Appliances is an independent repair shop. We aren't affiliated with or endorsed by any retailer named here. Store names are used only to describe where an appliance was bought.";

/** Warranty providers we repair for, as they may appear on a retailer's plan. */
export const PARTNER_PROVIDERS = ["Allstate", "SquareTrade", "Asurion"] as const;

/**
 * What appliance mix our own tickets show for a store named as "where it was
 * bought" (the export described in lib/field-notes.ts SOURCE). Shares only, and
 * only stores with 20+ tickets get a record (content-rules checks it).
 */
export interface RetailerRecord {
  /** Size band (lib/shares.ts) of tickets naming this store. Internal. */
  tickets: number;
  /** Share (0-1) of those tickets per appliance, only rows with 20+ tickets. */
  byAppliance: { label: string; share: number }[];
  /** One hand-written line on what the records show. No quality claims. */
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
  /** Search description, where the summary is too long for one. */
  description?: string;
  /** Lead-in to the claim steps, specific to this store. */
  claimLede: string;
  steps: string[];
  contacts: { label: string; href: string }[];
  /** Short, retailer-specific context. */
  note?: string;
  record?: RetailerRecord;
  sources: WarrantyContact[];
  checked: string;
}

const CHECKED = "2026-12-24";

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
      "File with SquareTrade once that warranty ends, or right away for something it doesn't cover, such as a power surge or spoiled food. Do it online or at 833-763-0688.",
      "For a major appliance, SquareTrade asks for the Order Number from your Merchandise & Service Summary rather than the item receipt, so find that first.",
    ],
    contacts: [
      { label: "Home Depot plan claims (SquareTrade)", href: "https://www.squaretrade.com/thd/" },
      { label: "833-763-0688", href: "tel:+18337630688" },
    ],
    sources: [
      { label: "SquareTrade's Home Depot page", href: "https://www.squaretrade.com/thd/" },
      { label: "Home Depot plan brochure (PDF)", href: "https://www.homedepot.com/hdus/en_US/DTCCOMNEW/fetch/Global_Assets/PDFs/HDPP-MA-ENGLISH-BROCHURE-FINAL-071723.pdf" },
    ],
    checked: CHECKED,
  },
  {
    slug: "costco",
    name: "Costco",
    planName: "Allstate Protection Plan",
    provider: "Allstate",
    partner: true,
    summary:
      "Costco extends the manufacturer's warranty on major appliances to two years. The protection plans it sells on top of that are Allstate plans.",
    claimLede:
      "Costco members get a second year that shoppers elsewhere don't, so don't pay for a repair, or use a plan, before you check it.",
    steps: [
      "First year: start with the manufacturer. For the brands we're authorized for, it can send the warranty repair to us.",
      "Second year: call Costco Technical and Warranty Services at 1-866-861-0450 before you use a plan or pay anyone. Costco lists what counts as a major appliance on its site.",
      "After that, or for something the warranty doesn't cover: if you bought an Allstate plan, file the claim with Allstate.",
      "Keep your receipt and have the model and serial number ready.",
    ],
    contacts: [
      { label: "Costco Technical and Warranty Services", href: "https://techsupport.costco.com/app/answers/detail/a_id/1001266" },
      { label: "1-866-861-0450", href: "tel:+18668610450" },
      { label: "Costco protection plan help", href: "https://productsupport.costco.com/customer/article/allstateprotectionplanfaqs" },
    ],
    sources: [
      { label: "Costco protection plan questions", href: "https://productsupport.costco.com/customer/article/allstateprotectionplanfaqs" },
      { label: "Costco's major appliance policy", href: "https://customerservice.costco.com/app/answers/answer_view/a_id/1213" },
      { label: "Frigidaire warranty at Costco", href: "https://www.frigidaire.com/en/costco-warranty-policy" },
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
    description:
      "Appliance from Nebraska Furniture Mart broke? Its protection plans are serviced by SquareTrade, an Allstate company we repair for. How the claim works.",
    claimLede:
      "NFM major-appliance plans carry a few extras beyond the repair itself, so read yours before you file.",
    steps: [
      "During the manufacturer's warranty (usually 90 days to a year, per Allstate), a covered problem is referred to the manufacturer. For the brands we're authorized for, that repair can come to us.",
      "After that, file online on Allstate's NFM claim page. Your receipt is required, and Allstate asks you to have the appliance with you.",
      "If a refrigerator or freezer failure spoils food, most NFM major-appliance plans include a spoiled-food benefit. You claim it through Redeem Benefits in your Allstate account.",
      "Most of those plans also include a laundry-service benefit if a washer or dryer can't be fixed within 14 days of the first on-site visit.",
    ],
    contacts: [{ label: "NFM plan claims (Allstate)", href: "https://www.squaretrade.com/nfm" }],
    record: {
      tickets: 20,
      byAppliance: [],
      line: "We repair appliances bought at Nebraska Furniture Mart, including refrigerators and washers. That shows where an appliance was bought, not how well it holds up.",
    },
    sources: [
      { label: "SquareTrade's NFM page", href: "https://www.squaretrade.com/nfm" },
    ],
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
      "No plan yet? Allstate gives you 90 days from the appliance's purchase date to add one, at a Menards store.",
      "While the manufacturer's warranty runs, Allstate refers covered problems to the manufacturer. For the brands we're authorized for, the manufacturer can send that repair to us.",
      "After that, or if the manufacturer won't cover something the plan does, file online on Allstate's Menards claim page with your receipt. Allstate may ask for the serial number.",
      "For in-home service, Allstate wants you at the appliance for troubleshooting during the claim, so file from home.",
    ],
    contacts: [{ label: "Menards plan claims (Allstate)", href: "https://www.squaretrade.com/menards/" }],
    sources: [
      { label: "SquareTrade's Menards page", href: "https://www.squaretrade.com/menards/" },
    ],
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
      "After that, or right away for a power surge or spoiled food, file the plan claim at claims.lowesprotect.com using the phone number or email on the plan. Keep proof of any food you lost. The administrator picks the shop.",
      "Have a plan? Wait for the administrator's decision before anyone works on the appliance: a repair it didn't authorize can put the plan at risk. No plan? Call us directly.",
    ],
    contacts: [{ label: "Lowe's plan claims", href: "https://www.lowes.com/l/help/lowes-protection-plan" }],
    record: {
      tickets: 50,
      byAppliance: [
        { label: "Refrigerators", share: 0.35 },
        { label: "Washers", share: 0.31 },
      ],
      line: "Lowe's purchases come up often in our repairs, and refrigerators and washers lead the list.",
    },
    sources: [
      { label: "Lowe's protection plans", href: "https://www.lowes.com/l/help/lowes-protection-plan" },
      { label: "Lowe's major appliance plan (PDF)", href: "https://www.lowes.com/pdf/Lowes_Protection_Plan_Details_Major_Appliances.pdf" },
    ],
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
      "While the brand's warranty lasts, problems it covers go to the brand. That includes Samsung and LG appliances and TVs, which we're authorized for.",
      "After that, or right away for listed problems the warranty leaves out, such as a power surge, start the claim with Best Buy or Geek Squad. The administrator chooses the repair company. Spoiled-food claims have a deadline, so file soon.",
      "No plan, or a claim that was turned down? Call us directly. TVs come to our Lincoln shop; appliances are fixed in your home.",
    ],
    contacts: [{ label: "Geek Squad Protection help", href: "https://www.bestbuy.com/GSPFAQ" }],
    sources: [
      { label: "Best Buy plan questions", href: "https://www.bestbuy.com/GSPFAQ" },
      { label: "Best Buy plan terms (PDF)", href: "https://storage.bestbuy.com/geeksquad/terms/gs_protection_plan/gsp_current_english.pdf" },
    ],
    checked: CHECKED,
  },
  {
    slug: "ferguson",
    name: "Ferguson Home",
    planName: "True Blue Protection Plan",
    partner: false,
    summary:
      "Ferguson Home sells appliances from a showroom in Omaha. If yours breaks, the brand's warranty comes first, then the True Blue plan if you bought one.",
    claimLede:
      "True Blue starts when the manufacturer's warranty ends, so find that end date first. It tells you who to call.",
    steps: [
      "Still under the manufacturer's warranty? Start the claim with the brand. For the brands we're authorized for, it can send that work to us.",
      "Warranty over, and you have True Blue? Call 844-868-5817 for service. The plan's power-surge coverage also starts only when the manufacturer's warranty ends.",
      "Ask what else the plan pays for. Ferguson Home lists food loss for refrigerators. If the manufacturer's warranty and True Blue together total five years, it also lists a laundry credit (washer or dryer) or a dine-out credit (range, wall oven or cooktop) when the appliance isn't repaired or replaced within 14 business days of a complete claim.",
      "Our advice: let the plan approve the repair before anyone works on the appliance, or it may not be covered. No plan, and the warranty is over? Call us directly.",
    ],
    contacts: [
      { label: "True Blue plan details", href: "https://www.fergusonhome.com/true-blue" },
      { label: "844-868-5817", href: "tel:+18448685817" },
    ],
    sources: [
      { label: "Ferguson Home plan page", href: "https://www.fergusonhome.com/true-blue" },
      { label: "Ferguson Omaha showroom", href: "https://www.fergusonhome.com/showroom/branch/omaha-ne-showroom-2715" },
    ],
    checked: CHECKED,
  },
];

export const retailerBySlug = (slug: string) => RETAILERS.find((r) => r.slug === slug);
