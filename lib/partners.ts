// Who we buy parts from, and which trade group we belong to.
//
// Feeds /parts, /partners, the homepage brand section and the business JSON-LD.
//
// RULES:
//  - A supplier is listed because we buy from it. Never write that it endorses,
//    certifies or recommends us, and never use its logo without written permission.
//  - Say only what the supplier's own page says about itself (`source`, read on
//    2026-12-24). Don't call one an "authorized distributor": neither says so.
//  - No account numbers, prices, discounts or order volumes.

import type { ImageName } from "@/lib/images";

export interface Supplier {
  id: "marcone" | "encompass";
  name: string;
  /** What it supplies, in a few words. */
  role: string;
  body: string;
  source: { label: string; href: string };
  photo: ImageName;
}

export const SUPPLIERS: readonly Supplier[] = [
  {
    id: "marcone",
    name: "Marcone",
    role: "Appliance parts",
    body: "Where we order original (OEM) appliance parts. Founded in St. Louis in 1932, Marcone has supplied appliance repair companies for almost a century.",
    source: { label: "About Marcone", href: "https://www.marcone.com/about-us/" },
    photo: "parts-warehouse",
  },
  {
    id: "encompass",
    name: "Encompass",
    role: "Electronics and appliance parts",
    body: "Encompass began in 1953 helping radio and TV repair shops, and now carries parts for almost 350 brands of electronics, audio equipment and appliances.",
    source: { label: "About Encompass", href: "https://solutions.encompass.com/about-us/" },
    photo: "parts-drawers",
  },
];

/** Membership stated by the owner, 2026-12-24. */
export const MSA = {
  name: "Marcone Servicers Association",
  short: "MSA",
  url: "https://www.msaworld.com/",
  benefitsUrl: "https://www.msaworld.com/benefits",
} as const;

export const SUPPLIER_DISCLAIMER =
  "Marcone, Encompass and MSA are independent of us. Naming them says where we buy and what we belong to. It doesn't mean they endorse us or stand behind our repairs.";
