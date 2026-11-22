// Post-build gate: scans every prerendered page (HTML, route bodies such as
// llms.txt and sitemap.xml, and the RSC payloads) for names that must never
// appear on the site. lib/content-rules.ts only sees the lib/ data; this also
// covers copy written directly in app/ and components/.
// Runs as part of `npm run build`.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { findForbidden } from "../lib/forbidden.mjs";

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
let count = 0;
for (const path of files(ROOT)) {
  count += 1;
  const raw = readFileSync(path, "utf8");
  const text = path.endsWith(".html") ? textOf(raw) : raw;
  for (const hit of findForbidden(text)) problems.push(`${relative(ROOT, path)}: forbidden name "${hit}"`);
}

if (problems.length) {
  console.error(`check-output: ${problems.length} problem(s):\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log(`check-output: ${count} built files clean.`);
