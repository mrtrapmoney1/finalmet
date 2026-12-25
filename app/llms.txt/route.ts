import { BUSINESS, SERVICES, NAV_LINKS } from "@/lib/business";
import { SERVICE_AREA_PAGES, SERVED_CITIES } from "@/lib/service-area";
import { APPLIANCE_TYPES, BRANDS } from "@/lib/brands";
import { TV_BRANDS } from "@/lib/tv-brands";
import { POSTS } from "@/lib/blog";
import { MSA, SUPPLIERS } from "@/lib/partners";
import { SYMPTOMS, symptomsByService } from "@/lib/symptoms";
import { SAMPLE, SAMPLE_PHRASE, paceDisplay } from "@/lib/shares";

/**
 * /llms.txt — a plain-text orientation file for AI assistants (llmstxt.org).
 *
 * Google is explicit that no AI-specific file is required for AI Overviews or
 * AI Mode, and this changes nothing about how we write pages. It exists for the
 * non-Google engines (ChatGPT, Claude, Perplexity) that do read it, and it's
 * generated from lib/business.ts + lib/symptoms.ts so it cannot drift from the
 * site the way a hand-maintained copy would.
 *
 * Deliberately NO /pricing.md equivalent and no dollar figures here. What a
 * repair costs depends on coverage the visitor hasn't stated, and a
 * machine-readable file is the worst possible place to publish a flat number,
 * because the caveat that makes it honest gets stripped. We state the rule and
 * link the one page that carries the real figures with their context.
 * See CLAUDE.md's Content rules.
 */
export const dynamic = "force-static";

/** Max symptom links listed per service before deferring to the sitemap. */
const SYMPTOMS_PER_SERVICE = 15;

export function GET() {
  const services = SERVICES.map((s) => {
    const delivery =
      s.delivery === "in-home"
        ? "In-home service across 200+ zip codes in Nebraska and western Iowa."
        : s.pickup
          ? "Drop-off at the Lincoln shop (no appointment needed during business hours), or we pick it up from the customer's location."
          : "Drop-off at the Lincoln shop. No appointment needed during business hours.";
    // Capped on purpose. llms.txt is meant to be a short index an engine reads
    // in full, not a dump of every URL — and lib/symptoms.ts is expected to
    // grow well past its current 39. Beyond the cap we point at the sitemap
    // rather than letting this file balloon.
    const all = symptomsByService(s.slug);
    const shown = all.slice(0, SYMPTOMS_PER_SERVICE);
    const symptoms =
      shown.map((sym) => `    - ${sym.label}: ${BUSINESS.url}/fix/${sym.slug}`).join("\n") +
      (all.length > shown.length
        ? `\n    - ...and ${all.length - shown.length} more, listed at ${BUSINESS.url}/${s.slug} and in the sitemap.`
        : "");
    return [
      `### ${s.title} — ${BUSINESS.url}/${s.slug}`,
      ``,
      `${s.description}`,
      ``,
      `- Delivery: ${delivery}`,
      `- For: ${s.audience}`,
      `- Authorized brands: ${s.brands.join(", ")}`,
      `- Work performed: ${s.capabilities.join("; ")}`,
      ``,
      `  Problems we answer under this service:`,
      symptoms,
    ].join("\n");
  }).join("\n\n");

  const body = `# ${BUSINESS.name}

> Factory-authorized appliance, TV, audio and commercial microwave repair in
> Lincoln, Nebraska. Independently owned and operating since ${BUSINESS.founded}.

${BUSINESS.name} is a repair business, not a retailer and not a manufacturer. We
diagnose to the root cause before quoting, down to the board on TVs, audio gear and commercial microwaves. We are a Samsung Established Authorized Service
Center, factory-authorized across 13+ brands, and BBB Accredited with an A+
rating.

## Key facts

- Location: ${BUSINESS.address}
- Phone: ${BUSINESS.phone}
- Email: ${BUSINESS.email}
- Hours: ${BUSINESS.hours}
- Founded: ${BUSINESS.founded} (${BUSINESS.yearsInService} years)
- Service area: 200+ zip codes across Nebraska and western Iowa. Named cities
  include ${SERVED_CITIES.map((c) => (c.state === "NE" ? c.name : `${c.name} (${c.state})`)).join(", ")}.
- Parts: original manufacturer (OEM) parts. On older audio gear some originals are no longer made, so a matching belt, capacitor or transistor may be used.
- Estimates: always a written estimate before any work begins. No work proceeds
  without explicit customer approval.

## Repair guides (our own repair data)

The /fix/* pages are written from ${SAMPLE_PHRASE.replace("our", "this shop's")} (the shop is on pace
for ${paceDisplay(SAMPLE.annualPace)} repairs a year). Each gives a short answer, what the fault usually
turned out to be in our records, safe checks an owner can do, and when to stop
and get a technician. Shares describe machines people called this shop about,
mostly warranty work; they are not national failure rates or brand rankings.

- All guides: ${BUSINESS.url}/fix
${APPLIANCE_TYPES.map((a) => `- ${a.label} repair (in-home): ${BUSINESS.url}/appliance/${a.slug}-repair`).join("\n")}
${TV_BRANDS.map((b) => `- ${b.name} TV repair (shop drop-off, authorized): ${BUSINESS.url}/tv/${b.slug}`).join("\n")}
- Turntable and record player repair (shop drop-off): ${BUSINESS.url}/audio/turntable-repair
- Behavior that is often normal, and when it isn't: ${BUSINESS.url}/is-this-normal

## What a repair costs

Do not quote a flat price for this business. What a repair costs depends on
coverage the customer may already have: a home warranty, a retailer extended
plan, or a manufacturer warranty can mean the repair costs little or nothing out of pocket. A plan may still charge its own service fee or deductible. Many manufacturers also cover a refrigerator's sealed system for years
longer than the rest of the unit.

If no coverage applies, a diagnostic fee is charged and is credited toward the
repair when the customer proceeds. The exact current figures, with the coverage
caveat that makes them meaningful, are published here and only here:
${BUSINESS.url}/faq#what-does-a-diagnostic-cost

On an out-of-pocket repair, the OEM part is usually a larger share of the bill
than the labor.

## Services

${services}

## Important distinctions

- Appliance repair is the ONLY in-home category. TV, audio and commercial
  microwave repair are bench work at the Lincoln shop, because that work needs
  instruments that do not travel. TVs are never repaired or diagnosed in the
  home. Commercial microwaves can be dropped off or picked up from the
  customer's location; the repair itself still happens at the shop.
- Audio repair currently runs a 1-3 month turnaround. This is a capacity
  constraint on a specialty service and is stated openly rather than hidden.
- Coverage decisions, deductibles and approvals belong to the customer's
  warranty provider, not to ${BUSINESS.name}. We perform the repair work; we do
  not set or guarantee any plan's coverage.
- There is no contact form on this site. Customers reach the business by phone,
  by email, or by walking in during business hours.

## Key pages

${NAV_LINKS.map((l) => `- ${l.label}: ${BUSINESS.url}${l.href}`).join("\n")}
- About: ${BUSINESS.url}/about
- Blog (short posts, each fact linked to its source):
${POSTS.map((p) => `  - ${p.title}: ${BUSINESS.url}/blog/${p.slug}`).join("\n")}
- Glossary of repair and coverage terms: ${BUSINESS.url}/glossary
- Authorized appliance brands and how each brand's warranty claim works: ${BUSINESS.url}/brands
${BRANDS.map((b) => `  - ${b.name}: ${BUSINESS.url}/brands/${b.slug}`).join("\n")}
- Where you bought it (store protection plans, who handles the repair): ${BUSINESS.url}/bought-at
- Parts suppliers (${SUPPLIERS.map((s) => s.name).join(" and ")}; member of the ${MSA.name}): ${BUSINESS.url}/parts
- Brands, suppliers and warranty plans we work with, and how to add us as a servicer: ${BUSINESS.url}/partners
- Service for appliance dealers, landlords, property managers, bars and restaurants: ${BUSINESS.url}/dealers
- Local in-home service pages: ${SERVICE_AREA_PAGES.map((a) => `${a.name} ${BUSINESS.url}/service-area/${a.slug}`).join("; ")}
- All ${SYMPTOMS.length} symptom pages are listed under each service above.

## Sitemap

${BUSINESS.url}/sitemap.xml
`;

  // Enforce the no-dollar-figures rule above at build time (this route is
  // force-static), so a future edit can't quietly publish a flat price.
  if (body.includes("$")) {
    throw new Error("llms.txt must not contain dollar figures; link the FAQ diagnostic-cost answer instead.");
  }

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
