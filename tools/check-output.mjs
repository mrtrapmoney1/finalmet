// Post-build gate: scans every prerendered page (HTML, route bodies such as
// llms.txt and sitemap.xml, and the RSC payloads) for names that must never
// appear on the site. lib/content-rules.ts only sees the lib/ data; this also
// covers copy written directly in app/ and components/. Also fails on any internal
// link with no page or no matching #anchor (tools/link-check.mjs), and on a page
// that a redirect in next.config.ts hides, and on anything Google Search Console would list as
// an indexing error (tools/google-errors.mjs).
// Runs as part of `npm run build`.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { findForbidden } from "../lib/forbidden.mjs";
import { brokenLinks } from "./link-check.mjs";
import { googleErrors } from "./google-errors.mjs";

const ROOT = join(process.cwd(), ".next", "server", "app");
const SCANNED = /\.(html|body|rsc|txt)$/;

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* files(path);
    else if (SCANNED.test(name)) yield path;
  }
}

const textOf = (raw) =>
  raw
    .replace(/<script[\s\S]*?<\/script>/gi, (s) => (s.includes("application/ld+json") ? s : " "))
    .replace(/<[^>]+>/g, " ");

// Owner rule (2026-12-26): percentages are fine; no counts or volumes from our records, and no
// remark that we see little of a brand, store, area or appliance. lib/content-rules.ts checks the
// data; this catches copy written in app/ and components/.
const RECORD_REMARKS = [
  /\bon pace\b|\bprojected\b/i,
  /\bfewer than \d[\d,]* [^."<]{0,40}\b(visits|calls|repairs|tickets)\b/i,
  /\b(calls|visits|repairs) a year\b/i,
  /\bsample of (our|this shop)|\b(our|the|that) sample\b|\b2025 (sample|repair|records|visits|in-home|tickets)\b/i,
  /\btoo (few|small)\b|\bsmall(er|est)? (sample|share|number)\b|\bread the mix\b|\border only\b/i,
  /\baren['’]t listed\b|\bbrand mix\b|\bwarranty work we['’]re sent\b|\bmost tickets\b/i,
  /\bwe see [^."<]{0,60}\bless often\b|\bin a few (cases|records)\b|\bat least one case\b/i,
];

/** Raw file as a reader meets it: meta and JSON-LD kept, React comments gone, entities decoded. */
const plain = (s) =>
  s
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");

const problems = [];
const paths = [...files(ROOT)];
for (const path of paths) {
  const raw = readFileSync(path, "utf8");
  const text = path.endsWith(".html") ? textOf(raw) : raw;
  for (const hit of findForbidden(text)) problems.push(`${relative(ROOT, path)}: forbidden name "${hit}"`);
  // Both passes: raw for meta tags and payloads, tag-stripped for sentences split by markup.
  const views = [plain(raw), plain(text)];
  for (const rule of RECORD_REMARKS) {
    const hit = views.map((v) => v.match(rule)).find(Boolean);
    if (hit) problems.push(`${relative(ROOT, path)}: record count or small-data remark "${hit[0]}"`);
  }
}

problems.push(...brokenLinks(ROOT, paths));

// A redirect wins over a page at the same address, so the page would never be seen.
const { redirects } = JSON.parse(readFileSync(join(process.cwd(), ".next", "routes-manifest.json"), "utf8"));
for (const { source, destination } of redirects) {
  if (existsSync(join(ROOT, `${source}.html`))) problems.push(`${source}: hidden by the redirect to ${destination}`);
}
problems.push(...googleErrors(ROOT, paths, redirects));

if (problems.length) {
  console.error(`check-output: ${problems.length} problem(s):\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log(`check-output: ${paths.length} built files clean, every internal link lands, no Google indexing errors.`);
