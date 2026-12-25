// Which warranty or plan can sit behind a repair, and where its claim starts.
//
// Feeds components/sections/CoverageMap.tsx on /home-warranty. Server-only.
//
// RULES:
//  - Name a plan company only if the owner confirms we repair on its claims
//    (CLAUDE.md, "Warranty partners") AND its role below was read on a public
//    page listed in `sources` on `checked`.
//  - Never pair a brand with a company that runs its own extended plan. Several
//    of those are run by companies this site does not name, and most brands
//    publish none. Plans follow the store or the seller, not the brand.
//  - No published plan gives customers the right to pick the repair company, so
//    copy says "ask whether you can request us", never "request us".
//  - No dollar figures, no coverage promises.

export interface PlanCompany {
  name: string;
  /** Where the plan comes from, in a few words. */
  via: string;
  /** The company's own claim page. Absent: the contract has the number. */
  claim?: { label: string; href: string };
}

export interface CoverageRoute {
  id: "manufacturer" | "plan" | "home-warranty";
  title: string;
  /** How to tell this is the one you have. */
  sign: string;
  firstMove: string;
  companies: PlanCompany[];
}

export const COVERAGE_CHECKED = "2026-12-23";

export const COVERAGE_SOURCES: readonly string[] = [
  "https://www.squaretrade.com/claim",
  "https://www.squaretrade.com/thd/",
  "https://www.squaretrade.com/nfm",
  "https://www.asurion.com/claims/",
  "https://www.asurion.com/claims/amazon/",
  "https://customer.centricity.com/",
  "https://vdacs.es.virginia.gov/pdf/registeredhscproviders.pdf",
];

export const COVERAGE_ROUTES: readonly CoverageRoute[] = [
  {
    id: "manufacturer",
    title: "Manufacturer warranty",
    sign: "It came with the machine, and the machine is fairly new.",
    firstMove: "Start with the brand. Pick yours to see its claim steps.",
    companies: [],
  },
  {
    id: "plan",
    title: "Protection plan",
    sign: "You added it at checkout or soon after, for this one machine.",
    firstMove: "Start with the plan company. Most breakdowns fall to it once the manufacturer warranty ends. Some plans cover a power surge or spoiled food from day one.",
    companies: [
      {
        name: "Allstate (SquareTrade)",
        via: "Home Depot, Costco, Nebraska Furniture Mart, Menards",
        claim: { label: "Allstate claims", href: "https://www.squaretrade.com/claim" },
      },
      {
        name: "Asurion",
        via: "Some Amazon plans, and others",
        claim: { label: "Asurion claims", href: "https://www.asurion.com/claims/" },
      },
      {
        name: "Centricity",
        via: "Some store plans. Check your contract",
        claim: { label: "Centricity claims", href: "https://customer.centricity.com/" },
      },
    ],
  },
  {
    id: "home-warranty",
    title: "Home warranty",
    sign: "One contract for many things in the house, often from a home sale.",
    firstMove: "Start with the company on your contract, and get its approval before any repair starts. It covers by appliance, not by brand.",
    companies: [{ name: "Armis Home Service Contracts", via: "Home warranty contracts", claim: { label: "Armis claims", href: "https://armishome.com/report-claim/" } }],
  },
];

export const COVERAGE_DISCLAIMER =
  "These are companies whose claims we repair on. Naming one doesn't mean it endorses us, and we don't sell or run any plan. Your provider decides what's covered and who it sends.";
