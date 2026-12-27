import type { MetadataRoute } from "next";
import { BUSINESS, SERVICES } from "@/lib/business";
import { SYMPTOMS } from "@/lib/symptoms";
import { APPLIANCE_TYPES, BRANDS, brandAppliancePairs } from "@/lib/brands";
import { RETAILERS } from "@/lib/retailers";
import { SERVICE_AREA_PAGES } from "@/lib/service-area";
import { TV_BRANDS } from "@/lib/tv-brands";
import { POSTS } from "@/lib/blog";

// Generates /sitemap.xml: every page on the site. The build fails if a page is missing here
// or says noindex (tools/google-errors.mjs).
//
// No `lastModified`: there is no honest per-page source for it, and build time
// would claim every page changed on every deploy (same rule as `dateModified`
// in lib/schema.ts). Google ignores `changeFrequency` and `priority`, so those
// are omitted too.
const STATIC_PATHS = [
  "",
  "/fix",
  "/is-this-normal",
  "/blog",
  "/about",
  "/services",
  "/home-warranty",
  "/service-area",
  "/brands",
  "/bought-at",
  "/partners",
  "/parts",
  "/dealers",
  "/faq",
  "/glossary",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/audio/turntable-repair",
  "/appliance/washer-dryer-combo-repair",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...STATIC_PATHS,
    ...SERVICES.map((s) => `/${s.slug}`),
    ...APPLIANCE_TYPES.map((a) => `/appliance/${a.slug}-repair`),
    ...TV_BRANDS.map((b) => `/tv/${b.slug}`),
    ...SYMPTOMS.map((s) => `/fix/${s.slug}`),
    ...BRANDS.map((b) => `/brands/${b.slug}`),
    ...brandAppliancePairs().map(({ brand, appliance }) => `/brands/${brand.slug}/${appliance.slug}`),
    ...SERVICE_AREA_PAGES.map((a) => `/service-area/${a.slug}`),
    ...RETAILERS.map((r) => `/bought-at/${r.slug}`),
    ...POSTS.map((p) => `/blog/${p.slug}`),
  ];
  return paths.map((path) => ({ url: `${BUSINESS.url}${path}` }));
}
