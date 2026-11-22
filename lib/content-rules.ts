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
import { SYMPTOMS } from "@/lib/symptoms";
import { BRANDS, APPLIANCE_TYPES, type ApplianceSlug } from "@/lib/brands";
import { BRAND_APPLIANCE_RECORDS } from "@/lib/brand-records";
import { RETAILERS, PARTNER_PROVIDERS } from "@/lib/retailers";
import { SERVICE_AREA_PAGES, ZIP_REGIONS } from "@/lib/service-area";
import { MIN_SAMPLE } from "@/lib/shares";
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

/** Everything published from lib/ that a visitor, crawler or llms.txt can see. */
const PUBLISHED_CONTENT = {
  BUSINESS, SERVICES, STATS, TRUST_BADGES, SYMPTOMS, FIELD_NOTES, GLOSSARY, NORMAL,
  BRANDS, RETAILERS, SERVICE_AREA_PAGES, BRAND_APPLIANCE_RECORDS,
};

/** Returns every violation, so one build run reports them all. */
export function findContentViolations(): string[] {
  const problems: string[] = [];

  for (const [name, value] of Object.entries(PUBLISHED_CONTENT)) {
    const text = JSON.stringify(value);
    for (const term of FORBIDDEN_TERMS) {
      const hit = text.match(term);
      if (hit) problems.push(`${name}: forbidden term "${hit[0]}"`);
    }
    for (const hit of findForbidden(text)) problems.push(`${name}: forbidden name "${hit}"`);
    // Pricing rule: exact figures live only in BUSINESS.diagnostic, which only
    // the FAQ answer #what-does-a-diagnostic-cost renders.
    const priced = name === "BUSINESS" ? JSON.stringify({ ...BUSINESS, diagnostic: null }) : text;
    if (/\$\d/.test(priced)) problems.push(`${name}: contains a dollar figure outside BUSINESS.diagnostic`);
  }

  const symptomSlugs = new Set(SYMPTOMS.map((s) => s.slug));
  for (const symptom of SYMPTOMS) {
    if (!FIELD_NOTES[symptom.slug]) problems.push(`symptom "${symptom.slug}" has no field note`);
    for (const term of symptom.glossary ?? []) {
      if (!glossaryBySlug(term)) problems.push(`symptom "${symptom.slug}" cites unknown glossary term "${term}"`);
    }
  }

  for (const [slug, note] of Object.entries(FIELD_NOTES)) {
    if (!symptomSlugs.has(slug)) problems.push(`field note "${slug}" has no matching symptom`);
    // Field notes carry no prices (pricing rule), and shares need enough
    // tickets behind them to be honest.
    if (JSON.stringify(note).includes("$")) problems.push(`field note "${slug}" contains a dollar figure`);
    const shared = note.causes.some((c) => c.share !== undefined);
    if (shared && (note.repaired === undefined || note.repaired < MIN_SAMPLE || note.pace === undefined)) {
      problems.push(`field note "${slug}" shows shares without ${MIN_SAMPLE}+ repairs and a pace`);
    }
    if (note.causes.some((c) => c.share !== undefined && (c.share < 0 || c.share > 1))) problems.push(`field note "${slug}" has a share outside 0-1`);
    if (note.repaired !== undefined && note.n !== undefined && note.repaired > note.n) problems.push(`field note "${slug}" has more repaired than tickets`);
    const copy = [note.tldr, note.stop, ...note.notBroken, ...note.checks, ...note.causes.map((c) => c.note)].join(" ");
    const tally = copy.match(TALLY);
    if (tally) problems.push(`field note "${slug}" has a raw tally in its copy: "${tally[0]}"`);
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
    if (!b.warranty.sources.length || b.warranty.sources.some((u) => !u.startsWith("https://"))) {
      problems.push(`brand "${b.slug}" needs https sources for its warranty steps`);
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(b.warranty.checked)) problems.push(`brand "${b.slug}" has no valid checked date`);
    if (JSON.stringify(b).includes("$")) problems.push(`brand "${b.slug}" contains a dollar figure`);
  }
  for (const a of APPLIANCE_TYPES) {
    for (const s of a.symptoms) if (!symptomSlugsAll.has(s)) problems.push(`appliance "${a.slug}" lists unknown symptom "${s}"`);
  }

  // Retailer pages: "partner" only when the plan's provider is one we repair for.
  for (const r of RETAILERS) {
    if (r.partner && !(r.provider && (PARTNER_PROVIDERS as readonly string[]).includes(r.provider))) {
      problems.push(`retailer "${r.slug}" is marked partner without a partner provider`);
    }
    if (!r.sources.length || r.sources.some((u) => !u.startsWith("https://"))) {
      problems.push(`retailer "${r.slug}" needs https sources`);
    }
    if (JSON.stringify(r).includes("$")) problems.push(`retailer "${r.slug}" contains a dollar figure`);
  }

  // Records from the 2025 sample follow the same under-20 rule as the field notes.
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

  // Local pages must point at real regions.
  const regionNames = new Set(ZIP_REGIONS.map((r) => r.name));
  for (const a of SERVICE_AREA_PAGES) {
    for (const r of a.regions) if (!regionNames.has(r)) problems.push(`area "${a.slug}" names unknown region "${r}"`);
    // Shares follow the field-note under-20 rule, per published row.
    const { record } = a;
    if (record.visits < MIN_SAMPLE) problems.push(`area "${a.slug}" record rests on fewer than ${MIN_SAMPLE} visits`);
    for (const row of record.byAppliance) {
      if (!rowOk(row.share, record.visits)) problems.push(`area "${a.slug}" shows ${row.appliance} on fewer than ${MIN_SAMPLE} visits`);
    }
    const listed = record.byAppliance.reduce((sum, row) => sum + row.share, 0);
    if (listed > 1.01) problems.push(`area "${a.slug}" appliance shares add up to more than 100%`);
    if (TALLY.test(record.mix + " " + (record.pattern ?? ""))) problems.push(`area "${a.slug}" has a raw tally in its copy`);
    if (JSON.stringify(record).includes("$")) problems.push(`area "${a.slug}" record contains a dollar figure`);
  }

  return problems;
}

export function assertContentRules(): void {
  const problems = findContentViolations();
  if (problems.length) {
    throw new Error(`Content rules broken (see CLAUDE.md "Content rules"):\n  - ${problems.join("\n  - ")}`);
  }
}
