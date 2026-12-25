// Structured data helpers.
//
// Every builder here is driven off lib/business.ts / lib/symptoms.ts — nothing
// is hand-written per page, same rule as the rest of the content layer.
//
// Entity graph: app/layout.tsx emits ONE LocalBusiness node on every route,
// carrying a stable `@id` of `${BUSINESS.url}/#business`. Everything below
// references that node by `@id` via `businessRef()` rather than restating the
// business inline, so crawlers resolve 56 pages to a single entity instead of
// 56 lookalike copies.
//
// Deliberately NOT here, and please don't add them:
//  - `AggregateRating` / `Review` on our own LocalBusiness. Google treats a
//    review of entity A published on entity A's site as self-serving markup;
//    it forfeits the star rich result and risks a manual action. See
//    DECISIONS.md 2026-09-22.
//  - `FAQPage` on pages that aren't visibly a list of questions and answers.
//    The markup has to describe content the visitor can actually see, or it's
//    the "content written for AI" pattern Google's own guidance calls out.
//  - `dateModified`. We have no honest per-page source for it. Build time is
//    a lie (every page would claim to change on every deploy) and an absent
//    field beats a false one.
import type { BlogPost } from "./blog";
import { BUSINESS, type Service } from "./business";
import { img } from "./images";

/** Reference to the single LocalBusiness node emitted by app/layout.tsx. */
export function businessRef() {
  return { "@id": `${BUSINESS.url}/#business` };
}

/**
 * The site's name for Google results. Homepage only: Google reads it nowhere else, and
 * without it shows the bare domain. Alternates go from most to least wanted.
 */
export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BUSINESS.url}/#website`,
    name: BUSINESS.name,
    alternateName: [BUSINESS.shortAlt, BUSINESS.legalAlt, new URL(BUSINESS.url).hostname],
    url: `${BUSINESS.url}/`,
    publisher: businessRef(),
  };
}

/** The in-home service radius around the shop (160 km). */
function inHomeArea() {
  return {
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.lat,
      longitude: BUSINESS.geo.lng,
    },
    geoRadius: "160000",
  };
}

const brandNodes = (names: string[]) => names.map((name) => ({ "@type": "Brand", name }));

/**
 * A repair service we actually offer. `serviceType` and the offer catalog come
 * straight from SERVICES, so the markup can't drift from the page copy.
 *
 * No `offers.price`: what a repair costs depends on coverage the visitor
 * hasn't told us about yet, and publishing a flat figure in machine-readable
 * form is the same overstatement the Content rules forbid on-page — worse,
 * because structured data strips the caveat. See CLAUDE.md's Content rules.
 */
export function serviceJsonLd(
  service: Service,
  /**
   * `canonical` controls whether this node claims the stable Service `@id`.
   *
   * Only the service's own page may. A symptom page under /fix/* describes the
   * same service for context, but it is NOT a second copy of that entity — if
   * all 14 appliance symptom pages emitted `@id: .../appliance#service`, 15
   * URLs would be asserting they are the same thing, which is precisely the
   * entity confusion the `@id` discipline exists to prevent. Those pages emit
   * an anonymous Service node instead, and lean on their BreadcrumbList to
   * express the relationship.
   */
  { canonical = true }: { canonical?: boolean } = {},
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    ...(canonical ? { "@id": `${BUSINESS.url}/${service.slug}#service` } : {}),
    name: service.title,
    serviceType: service.title,
    description: service.description,
    provider: businessRef(),
    areaServed:
      service.delivery === "in-home" ? inHomeArea() : { "@type": "City", name: BUSINESS.city },
    // in-home vs. drop-off is the single most consequential fact about each
    // service, and the one customers most often get wrong.
    serviceOutput:
      service.delivery === "in-home"
        ? "In-home repair"
        : service.pickup
          ? "Shop repair, drop-off or pickup"
          : "Shop drop-off repair",
    audience: { "@type": "Audience", audienceType: service.audience },
    brand: brandNodes(service.brands),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.title} capabilities`,
      itemListElement: service.capabilities.map((c) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: c },
      })),
    },
  };
}

/**
 * Authorized in-home repair for one brand (/brands/[brand]), or one brand's
 * appliance (/brands/[brand]/[appliance]). Anonymous like the /fix nodes:
 * only /appliance owns the Service `@id`. Without this, every brand page
 * carried the generic all-brands node, so Samsung and LG looked identical to
 * a machine reader.
 */
export function brandServiceJsonLd({
  name,
  description,
  brands,
}: {
  /** e.g. "Samsung Appliance Repair" or "Samsung Washer Repair". */
  name: string;
  description: string;
  /** The SERVICES brand names this page covers (Brand.serviceBrands). */
  brands: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: "Appliance Repair",
    description,
    provider: businessRef(),
    areaServed: inHomeArea(),
    serviceOutput: "In-home repair",
    brand: brandNodes(brands),
  };
}

/**
 * In-home appliance repair in one local area (/service-area/[area]). An
 * anonymous Service node like the /fix pages' (only /appliance owns the
 * Service `@id`), narrowed to the area's named places.
 */
export function localServiceJsonLd(
  area: {
    name: string;
    state: "NE" | "IA";
    cities: string[];
    record: { towns: string[] };
  },
  /** Authorized appliance brands, named on the page so the markup matches it. */
  brands: string[],
) {
  const stateName = area.state === "IA" ? "Iowa" : "Nebraska";
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Appliance Repair in ${area.name}`,
    serviceType: "Appliance Repair",
    provider: businessRef(),
    serviceOutput: "In-home repair",
    areaServed: [...new Set([...area.cities, ...area.record.towns])].map((c) => ({
      "@type": "City",
      name: c,
      containedInPlace: { "@type": "State", name: stateName },
    })),
    brand: brandNodes(brands),
  };
}

/**
 * BreadcrumbList for nested routes. Build the `Crumb[]` once and pass the same
 * array to `<Breadcrumbs>`, so the visible trail and this markup can't drift.
 */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: `${BUSINESS.url}${crumb.path}`,
    })),
  };
}

/**
 * FAQPage. Only call this where the questions and answers are genuinely
 * rendered on the page as questions and answers.
 */
export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/**
 * One blog post. The shop is both author and publisher: posts carry no
 * writer's name.
 */
export function articleJsonLd(
  post: Pick<BlogPost, "slug" | "title" | "dek" | "photo">,
  /** The true publish date (`FIRST_PUBLISHED`), or null before launch. */
  published: string | null,
) {
  const url = `${BUSINESS.url}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.dek,
    // Google asks for the photo in three shapes; `shapes` is checked by lib/content-rules.ts.
    image: (img(post.photo).shapes ?? [img(post.photo).src]).map((src) => `${BUSINESS.url}${src}`),
    url,
    mainEntityOfPage: url,
    ...(published && { datePublished: published }),
    author: businessRef(),
    publisher: businessRef(),
  };
}

/**
 * Props for one script tag carrying one or more JSON-LD blocks:
 * `<script {...jsonLdScript(a, b)} />`.
 *
 * `<` is escaped to `<` so no string in the data (a label containing
 * `</script>`, say) can close the tag early. JSON parsers read it back as `<`.
 */
export function jsonLdScript(...blocks: object[]) {
  const json = JSON.stringify(blocks.length === 1 ? blocks[0] : blocks);
  return {
    type: "application/ld+json" as const,
    dangerouslySetInnerHTML: { __html: json.replace(/</g, "\\u003c") },
  };
}
