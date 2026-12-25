// Post-build gate: scans every prerendered page (HTML, route bodies such as
// llms.txt and sitemap.xml, and the RSC payloads) for names that must never
// appear on the site. lib/content-rules.ts only sees the lib/ data; this also
// covers copy written directly in app/ and components/. Also fails on any internal
// link with no page or no matching #anchor (tools/link-check.mjs), and on a page
// that a redirect in next.config.ts hides.
// Runs as part of `npm run build`.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { findForbidden } from "../lib/forbidden.mjs";
import { brokenLinks } from "./link-check.mjs";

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

const problems = [];
const paths = [...files(ROOT)];
for (const path of paths) {
  const raw = readFileSync(path, "utf8");
  const text = path.endsWith(".html") ? textOf(raw) : raw;
  for (const hit of findForbidden(text)) problems.push(`${relative(ROOT, path)}: forbidden name "${hit}"`);
}

problems.push(...brokenLinks(ROOT, paths));

// A redirect wins over a page at the same address, so the page would never be seen.
const { redirects } = JSON.parse(readFileSync(join(process.cwd(), ".next", "routes-manifest.json"), "utf8"));
for (const { source, destination } of redirects) {
  if (existsSync(join(ROOT, `${source}.html`))) problems.push(`${source}: hidden by the redirect to ${destination}`);
}

if (problems.length) {
  console.error(`check-output: ${problems.length} problem(s):\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log(`check-output: ${paths.length} built files clean, every internal link lands.`);
