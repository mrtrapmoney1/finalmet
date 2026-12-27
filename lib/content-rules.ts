// Build-time enforcement of the content rules in CLAUDE.md.
//
// `npm run build` is this repo's only test gate, so rules that used to live
// only in prose are checked here and fail the build when broken. Called once
// from app/layout.tsx (a server module), so none of this reaches the browser.
//
// Scope: the lib/ datasets below. Copy hand-written in app/ and components/
// is NOT scanned; grep for the forbidden terms when editing page copy.

import { BUSINESS, SERVICES, STATS, TRUST_BADGES } from "@/lib/business";
import { FIELD_NOTES } from "@/lib/field-notes";
import { GLOSSARY, glossaryBySlug } from "@/lib/glossary";
import { NORMAL } from "@/lib/normal";
import { SYMPTOMS, symptomCandidates } from "@/lib/symptoms";
import { prepare, rank } from "@/lib/match";
import { TRIAGE_CASES } from "@/lib/triage-cases";
import { BRANDS, APPLIANCE_TYPES, type ApplianceSlug } from "@/lib/brands";
import { PRODUCT_RECORDS, productBrandName } from "@/lib/product-records";
import { BRAND_APPLIANCE_RECORDS } from "@/lib/brand-records";
import { RETAILERS, PARTNER_PROVIDERS } from "@/lib/retailers";
import { COVERED_ZIPS, SERVICE_AREA_PAGES, ZIP_REGIONS } from "@/lib/service-area";
import { IN_HOME_MIX } from "@/lib/in-home-mix";
import { GUIDE_TEXT_SLUGS } from "@/lib/guide-text";
import { townForZip } from "@/lib/zip-towns";
import { MIN_SAMPLE } from "@/lib/shares";
import { TV_BRANDS } from "@/lib/tv-brands";
import { COVERAGE_ROUTES, COVERAGE_SOURCES, COVERAGE_DISCLAIMER } from "@/lib/coverage";
import { helperData } from "@/lib/helper-data";
import { SITUATIONS } from "@/lib/situations";
import { FIRST_PUBLISHED, POSTS, linksIn, publishedOn } from "@/lib/blog";
import { CERTIFICATES } from "@/lib/certificates";
import { img } from "@/lib/images";
import { MSA, SUPPLIERS, SUPPLIER_DISCLAIMER } from "@/lib/partners";
import { URGENT } from "@/lib/urgent";
import { COVERAGE_OPTIONS, DANGER, dangerIn, NEXT_TIME, OUT_OF_POCKET, say, START } from "@/lib/helper-flow";
import { HELPER_CASES } from "@/lib/helper-cases";
import { findForbidden } from "@/lib/forbidden.mjs";

/** A published share is a real fraction on a record of 20+ tickets. The repo holds
 *  size bands, not counts (lib/shares.ts), so the per-row 20+ check runs in the
 *  local pipeline before a share is written here. */
const rowOk = (share: number, sample: number) => share >= 0 && share <= 1 && sample >= MIN_SAMPLE;

/** Owner rule: no raw tallies in copy ("at least 3 calls", "147 tickets"). */
const TALLY = /\b(at least \d+|\d+ (?:of (?:these|those|them)|tickets?|calls?|repairs?|visits?|cases?|times))\b/i;

/**
 * Owner rules: excluded brand families, excluded warranty companies and
 * competitors are checked by fingerprint (lib/forbidden.mjs), so this public
 * repo never names them. No R600a work is a plain technical rule.
 */
const FORBIDDEN_TERMS: readonly RegExp[] = [/r-?600a/i, /isobutane/i];

/**
 * Owner rule (2026-12-26): percentages are fine. No counts or volumes from our
 * records, and no remark that the data on a brand, store, area or appliance is
 * small or a sample. scripts/stats_scan.py checks the built pages the same way.
 */
const RECORD_REMARKS: readonly RegExp[] = [
  /\bon pace\b|\bprojected\b/i,
  /\bfewer than \d[\d,]* [^."<]{0,40}\b(visits|calls|repairs|tickets)\b/i,
  /\b(calls|visits|repairs) a year\b/i,
  /\bsample of (our|this shop)|\b(our|the|that) sample\b|\b2025 (sample|repair|records|visits|tickets)\b/i,
  /\btoo (few|small)\b|\bsmall(er|est)? (sample|share|number)\b|\bread the mix\b|\border only\b/i,
  /\baren't listed\b|\bbrand mix\b|\bwarranty work we(\u2019|')re sent\b|\bmost tickets\b/i,
  /\bwe see [^."]{0,60}\bless often\b|\bin a few (cases|records)\b|\bat least one case\b/i,
];

/** Everything published from lib/ that a visitor, crawler or llms.txt can see. */
const PUBLISHED_CONTENT = {
  BUSINESS, SERVICES, STATS, TRUST_BADGES, SYMPTOMS, FIELD_NOTES, GLOSSARY, NORMAL,
  BRANDS, RETAILERS, SERVICE_AREA_PAGES, IN_HOME_MIX, BRAND_APPLIANCE_RECORDS,
  COVERAGE_ROUTES, COVERAGE_SOURCES, COVERAGE_DISCLAIMER,
  COVERAGE_OPTIONS, NEXT_TIME, OUT_OF_POCKET, SITUATIONS, DANGER, URGENT, POSTS,
  SUPPLIERS, MSA, SUPPLIER_DISCLAIMER, CERTIFICATES, TV_BRANDS, PRODUCT_RECORDS,
};

/** Steps that move a washer or dryer, or send someone behind it. */
const MOVES_LAUNDRY =
  /\bbehind (the |your )?(washer|dryer|it)\b|\bback (panel|of the machine)\b|\b(move|pull out|slide out) (it|the (washer|dryer))\b|\bpull (it|the (washer|dryer)) out\b|\btake the bolts out\b|\bcheck for shipping bolts\b/i;
const STACK_WARNING = /\bstack|\bon top\b|\bone tall\b|\bwithout moving\b/i;

/** Water near power: the caution about standing in water comes before the step that sends someone to the breaker. */
const NEAR_WATER = /\bstay out of (it|the water)\b|\bdon't step in it\b/i;
const TO_THE_BREAKER = /\bswitch (it|the \w+)( off)? (off )?(at the breaker|there)\b/i;
const WATER_CAUTION = /\bstand in water\b|\bstay dry\b|\bon dry floor\b/i;

/** Every piece of text in a record, however deep. */
function texts(value: unknown): string[] {
  if (typeof value === "string") return [value];
  return value && typeof value === "object" ? Object.values(value).flatMap(texts) : [];
}

/** Every step we publish about a washer or dryer, with the page it belongs to. Keyed by name, never by line. */
function laundrySteps(): [where: string, text: string][] {
  const guides = Object.entries(FIELD_NOTES)
    .filter(([slug]) => /^(washer|dryer)-/.test(slug))
    .flatMap(([slug, n]) => [...n.checks, n.stop].map((t): [string, string] => [`guide "${slug}"`, t]));
  const helper = SITUATIONS.filter((s) => s.item === "washer" || s.item === "dryer").flatMap((s) =>
    [s.answer, s.stop, ...(s.checks ?? [])].map((t): [string, string] => [`helper answer "${s.slug}"`, t]),
  );
  const normal = NORMAL.filter((q) => /washer|dryer/i.test(q.appliance) && !/dish/i.test(q.appliance)).flatMap((q) =>
    [q.tryThis, q.notNormalIf].map((t): [string, string] => [`normal "${q.slug}"`, t ?? ""]),
  );
  const posts = POSTS.filter((p) => p.item === "washer" || p.item === "dryer").flatMap((p) =>
    p.blocks.flatMap((b) => ("list" in b ? b.list : Object.values(b))).map((t): [string, string] => [`post "${p.slug}"`, String(t)]),
  );
  return [...guides, ...helper, ...normal, ...posts];
}

/** Returns every violation, so one build run reports them all. */
export function findContentViolations(): string[] {
  const problems: string[] = [];

  for (const [name, value] of Object.entries(PUBLISHED_CONTENT)) {
    const text = JSON.stringify(value);
    for (const term of FORBIDDEN_TERMS) {
      const hit = text.match(term);
      if (hit) problems.push(`${name}: forbidden term "${hit[0]}"`);
    }
    for (const rule of RECORD_REMARKS) {
      const hit = text.match(rule);
      if (hit) problems.push(`${name}: record count or small-data remark "${hit[0]}"`);
    }
    for (const step of texts(value)) {
      const act = step.search(TO_THE_BREAKER);
      const caution = step.search(WATER_CAUTION);
      if (NEAR_WATER.test(step) && act >= 0 && (caution < 0 || caution > act)) {
        problems.push(`${name}: sends people to the breaker before the standing-in-water caution: "${step.slice(0, 70)}"`);
      }
    }
    for (const hit of findForbidden(text)) problems.push(`${name}: forbidden name "${hit}"`);
    // Pricing rule: exact figures live only in BUSINESS.diagnostic, which only
    // the FAQ answer #what-does-a-diagnostic-cost renders.
    const priced = name === "BUSINESS" ? JSON.stringify({ ...BUSINESS, diagnostic: null }) : text;
    if (/\$\d/.test(priced)) problems.push(`${name}: contains a dollar figure outside BUSINESS.diagnostic`);
  }

  for (const post of POSTS) {
    if (img(post.photo).shapes?.length !== 3) problems.push(`post "${post.slug}": photo "${post.photo}" is missing its three search shapes`);
  }

  const symptomSlugs = new Set(SYMPTOMS.map((s) => s.slug));
  for (const symptom of SYMPTOMS) {
    if (!FIELD_NOTES[symptom.slug]) problems.push(`symptom "${symptom.slug}" has no field note`);
    for (const term of symptom.glossary ?? []) {
      if (!glossaryBySlug(term)) problems.push(`symptom "${symptom.slug}" cites unknown glossary term "${term}"`);
    }
  }

  for (const slug of GUIDE_TEXT_SLUGS) if (!symptomSlugs.has(slug)) problems.push(`guide text "${slug}" has no matching symptom`);

  for (const [slug, note] of Object.entries(FIELD_NOTES)) {
    if (!symptomSlugs.has(slug)) problems.push(`field note "${slug}" has no matching symptom`);
    // Field notes carry no prices (pricing rule), and shares need enough
    // tickets behind them to be honest.
    if (JSON.stringify(note).includes("$")) problems.push(`field note "${slug}" contains a dollar figure`);
    const shared = note.causes.some((c) => c.share !== undefined);
    if (shared && (note.repaired === undefined || note.repaired < MIN_SAMPLE)) {
      problems.push(`field note "${slug}" shows shares without ${MIN_SAMPLE}+ repairs`);
    }
    if (note.causes.some((c) => c.share !== undefined && (c.share < 0 || c.share > 1))) problems.push(`field note "${slug}" has a share outside 0-1`);
    if (note.repaired !== undefined && note.n !== undefined && note.repaired > note.n) problems.push(`field note "${slug}" has more repaired than tickets`);
    const copy = [note.tldr, note.stop, ...note.notBroken, ...note.checks, ...note.causes.map((c) => c.note)].join(" ");
    const tally = copy.match(TALLY);
    if (tally) problems.push(`field note "${slug}" has a raw tally in its copy: "${tally[0]}"`);
  }

  // The repair helper: danger is caught, everyday words aren't, and only copy
  // (never sample sizes or shares) reaches the browser.
  const helper = helperData();
  for (const [text, want] of HELPER_CASES) {
    const got = dangerIn(text) ?? say(START, text, helper).problem;
    if (got !== want) problems.push(`helper: "${text}" gives "${got}", expected "${want}"`);
  }
  for (const p of helper.problems) {
    if (p.item !== null && !helper.items.some((i) => i.slug === p.item)) problems.push(`helper: "${p.slug}" has unknown item`);
    if (p.item === null && !p.slug.startsWith("appliance-")) problems.push(`helper: "${p.slug}" has no item`);
  }
  const helperSlugs = helper.problems.map((p) => p.slug);
  for (const slug of new Set(helperSlugs.filter((s, i) => helperSlugs.indexOf(s) !== i))) problems.push(`helper: "${slug}" is used twice`);
  for (const s of SITUATIONS) {
    // Either there is something safe to check, or the answer is all there is. Never both "switch it off" and "try this".
    if (s.off && s.checks?.length) problems.push(`situation "${s.slug}" says to switch it off, then gives checks`);
    if (s.link && !s.link.href.startsWith("https://")) problems.push(`situation "${s.slug}" needs an https link`);
    const copy = [s.answer, s.stop, ...(s.checks ?? []), ...s.look].join(" ");
    if (TALLY.test(copy) || /\bour (records|notes|sample)\b|\d%/i.test(copy)) problems.push(`situation "${s.slug}" claims a finding from our records`);
  }
  if (/"(n|repaired|share)":/.test(JSON.stringify(helper))) problems.push("helper data carries internal counts or shares");

  // Blog posts: each one is sourced in the text, tied into the site, and free
  // of figures from our tickets (those live on the guides, with their caveats).
  const postSlugs = POSTS.map((p) => p.slug);
  if (new Set(postSlugs).size !== postSlugs.length) problems.push("two blog posts share a slug");
  for (const post of POSTS) {
    const links = linksIn(post);
    const text = JSON.stringify(post);
    if (links.filter((l) => l.href.startsWith("/")).length < 2) problems.push(`post "${post.slug}" needs at least two links into the site`);
    if (!links.some((l) => l.href.startsWith("https://"))) problems.push(`post "${post.slug}" cites no outside source`);
    for (const l of links) {
      if (!/^(\/|https:\/\/)/.test(l.href)) problems.push(`post "${post.slug}" has a bad link "${l.href}"`);
      if (/^(here|click here|this|read more|link)$/i.test(l.text)) problems.push(`post "${post.slug}" links the word "${l.text}"; link words that name the page`);
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(post.checked)) problems.push(`post "${post.slug}" has no valid checked date`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(publishedOn(post)) || publishedOn(post) < FIRST_PUBLISHED) problems.push(`post "${post.slug}" has no valid publish date`);
    if (/\bour (records|sample)\b/i.test(text) || TALLY.test(text)) problems.push(`post "${post.slug}" quotes figures from our records`);
    if (text.includes("\u2014")) problems.push(`post "${post.slug}" has an em-dash`);
  }

  for (const q of NORMAL) {
    if (q.symptom && !symptomSlugs.has(q.symptom)) problems.push(`normal "${q.slug}" links unknown symptom "${q.symptom}"`);
  }

  // Brand pages: owner-confirmed authorized brands only, every step sourced.
  const authorized = new Set(SERVICES.find((s) => s.slug === "appliance")?.brands ?? []);
  const symptomSlugsAll = new Set(SYMPTOMS.map((s) => s.slug));
  for (const b of BRANDS) {
    for (const name of b.serviceBrands) {
      if (!authorized.has(name)) problems.push(`brand "${b.slug}" lists "${name}", which isn't an authorized appliance brand`);
    }
    if (!b.warranty.sources.length || b.warranty.sources.some((u) => !u.label || !u.href.startsWith("https://"))) {
      problems.push(`brand "${b.slug}" needs https sources for its warranty steps`);
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(b.warranty.checked)) problems.push(`brand "${b.slug}" has no valid checked date`);
    if (JSON.stringify(b).includes("$")) problems.push(`brand "${b.slug}" contains a dollar figure`);
  }
  for (const a of APPLIANCE_TYPES) {
    for (const s of a.symptoms) if (!symptomSlugsAll.has(s)) problems.push(`appliance "${a.slug}" lists unknown symptom "${s}"`);
  }

  // Product and brand x product rows: percentages need the 20+ band, order-only rows carry none,
  // and a brand must be authorized for the product.
  const seen = new Set<string>();
  for (const r of PRODUCT_RECORDS) {
    const key = `${r.brand ?? "all"}/${r.product}`;
    if (seen.has(key)) problems.push(`product record "${key}" is listed twice`);
    seen.add(key);
    if (r.brand && !productBrandName(r.product, r.brand)) problems.push(`product record "${key}": brand isn't authorized for this product`);
    const values = r.parts.map((p) => p.share);
    const shared = values.filter((v): v is number => v !== undefined);
    if (shared.length && r.band < MIN_SAMPLE) problems.push(`product record "${key}" shows shares without the ${MIN_SAMPLE}+ band`);
    if (shared.some((v) => v < 0 || v > 1)) problems.push(`product record "${key}" has a share outside 0-1`);
    const firstBare = values.indexOf(undefined);
    if (firstBare >= 0 && values.slice(firstBare).some((v) => v !== undefined)) problems.push(`product record "${key}" lists a share after a part without one`);
    if (shared.some((v, i) => i > 0 && v > shared[i - 1]!)) problems.push(`product record "${key}" shares are not largest first`);
  }

  // TV brand pages: authorized TV brands only, every step sourced.
  const tvAuthorized = new Set(SERVICES.find((s) => s.slug === "tv")?.brands ?? []);
  for (const b of TV_BRANDS) {
    if (!tvAuthorized.has(b.name)) problems.push(`TV brand "${b.slug}" isn't on the authorized TV list`);
    if (!b.warranty.sources.length || b.warranty.sources.some((u) => !u.label || !u.href.startsWith("https://"))) {
      problems.push(`TV brand "${b.slug}" needs https sources for its warranty steps`);
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(b.warranty.checked)) problems.push(`TV brand "${b.slug}" has no valid checked date`);
    const text = JSON.stringify(b);
    if (text.includes("$")) problems.push(`TV brand "${b.slug}" contains a dollar figure`);
    for (const hit of findForbidden(text)) problems.push(`TV brand "${b.slug}": forbidden name "${hit}"`);
  }

  // Retailer pages: "partner" only when the plan's provider is one we repair for.
  for (const r of RETAILERS) {
    if (r.partner && !(r.provider && (PARTNER_PROVIDERS as readonly string[]).includes(r.provider))) {
      problems.push(`retailer "${r.slug}" is marked partner without a partner provider`);
    }
    if (!r.sources.length || r.sources.some((u) => !u.label || !u.href.startsWith("https://"))) {
      problems.push(`retailer "${r.slug}" needs https sources`);
    }
    if (JSON.stringify(r).includes("$")) problems.push(`retailer "${r.slug}" contains a dollar figure`);
  }

  // Records from our tickets follow the same under-20 rule as the field notes.
  for (const r of RETAILERS) {
    if (!r.record) continue;
    if (r.record.tickets < MIN_SAMPLE) problems.push(`retailer "${r.slug}" record rests on fewer than ${MIN_SAMPLE} tickets`);
    for (const row of r.record.byAppliance) {
      if (!rowOk(row.share, r.record.tickets)) problems.push(`retailer "${r.slug}" shows ${row.label} on fewer than ${MIN_SAMPLE} tickets`);
    }
    if (TALLY.test(r.record.line)) problems.push(`retailer "${r.slug}" has a raw tally in its record line`);
  }
  for (const [key, rec] of Object.entries(BRAND_APPLIANCE_RECORDS)) {
    const [brandSlug, applianceSlug] = key.split("/");
    const brand = BRANDS.find((b) => b.slug === brandSlug);
    if (!brand || !brand.appliances.includes(applianceSlug as ApplianceSlug)) {
      problems.push(`brand record "${key}" doesn't match an authorized brand's appliance`);
    }
    if (rec.n < MIN_SAMPLE) problems.push(`brand record "${key}" rests on fewer than ${MIN_SAMPLE} tickets`);
    if (rec.repaired > rec.n) problems.push(`brand record "${key}" has more repaired than tickets`);
    if (rec.parts.some((p) => p.share !== undefined) && rec.repaired < MIN_SAMPLE) {
      problems.push(`brand record "${key}" shows shares on fewer than ${MIN_SAMPLE} repairs`);
    }
    if (rec.parts.some((p) => p.share !== undefined && (p.share < 0 || p.share > 1))) problems.push(`brand record "${key}" has a share outside 0-1`);
    if (TALLY.test(rec.takeaway)) problems.push(`brand record "${key}" has a raw tally in its takeaway`);
    if (JSON.stringify(rec).includes("$")) problems.push(`brand record "${key}" contains a dollar figure`);
  }

  // Every covered zip is shown under its town, so each one needs a town.
  const townless = COVERED_ZIPS.filter((zip) => !townForZip(zip));
  if (townless.length > 0) problems.push(`zips with no town in lib/zip-towns.ts: ${townless.join(", ")}`);

  // Local pages must point at real regions.
  const regionNames = new Set(ZIP_REGIONS.map((r) => r.name));
  for (const a of SERVICE_AREA_PAGES) {
    for (const r of a.regions) if (!regionNames.has(r)) problems.push(`area "${a.slug}" names unknown region "${r}"`);
    if (/share|%|\b(most|busiest|lead(s|ing)?|top)\b/i.test(JSON.stringify(a))) {
      problems.push(`area "${a.slug}" ranks or measures a place; figures are for all calls together (lib/in-home-mix.ts)`);
    }
    const rest = a.towns[0] === a.name ? a.towns.slice(1) : a.towns;
    if (rest.some((t, i) => i > 0 && t < rest[i - 1]!)) problems.push(`area "${a.slug}" towns must run A to Z, never by how often we visit`);
    if (a.gas && !a.gas.href.startsWith("https://")) problems.push(`area "${a.slug}" needs an https source for its gas emergency line`);
  }

  // One mix for every in-home call, from enough calls to be honest.
  for (const row of IN_HOME_MIX.byAppliance) {
    if (!rowOk(row.share, IN_HOME_MIX.visits)) problems.push(`in-home mix: ${row.appliance} share is not publishable`);
  }
  if (IN_HOME_MIX.byAppliance.reduce((sum, r) => sum + r.share, 0) > 1.01) problems.push("in-home mix adds up to more than 100%");

  // Moving or reaching behind a washer or dryer can tip a stacked pair. Every step that asks for it says so.
  for (const [where, text] of laundrySteps()) {
    if (MOVES_LAUNDRY.test(text) && !STACK_WARNING.test(text)) problems.push(`${where}: asks people to move or reach behind a washer or dryer without the stacked-unit warning: "${text.slice(0, 70)}"`);
  }

  // The homepage search gives the right first answer for real phrasings.
  const prepared = prepare(symptomCandidates());
  for (const [query, slug] of TRIAGE_CASES) {
    const got = rank(query, prepared)[0]?.item.slug ?? "nothing";
    if (got !== slug) problems.push(`triage: "${query}" answers "${got}", expected "${slug}"`);
  }

  return problems;
}

export function assertContentRules(): void {
  const problems = findContentViolations();
  if (problems.length) {
    throw new Error(`Content rules broken (see CLAUDE.md "Content rules"):\n  - ${problems.join("\n  - ")}`);
  }
}
