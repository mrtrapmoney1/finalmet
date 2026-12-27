// Fails the build on anything Google Search Console would list as an indexing error, and on
// search-result text that is missing or cut off. Called by tools/check-output.mjs.
//
// REPORTED holds every address Search Console has ever listed. When it lists a new one, add it
// here and fix its cause. An address never leaves this list: Google keeps asking for old ones.
import { readFileSync } from "node:fs";
import { relative, sep } from "node:path";

const REPORTED = [
  // Not found (404), first detected 2026-10-05
  "/index.html",
  "/home/",
  "/troubleshooting/appliances",
  "/troubleshooting/tv",
  "/partners",
  "/products/samsung-dc31-00055g-dryer-drive-motor",
  "/appliance-repair-bellevue",
  "/warranty",
  // Forbidden (403)
  "/index.php",
  // Noindex
  "/terms",
  "/privacy-policy",
  // Discovered or crawled, not indexed
  "/home-warranty",
  "/service-area",
  "/services",
  "/opengraph-image",
];

const DESCRIPTION_MIN = 70;
const DESCRIPTION_MAX = 160;
const SYSTEM_PAGES = new Set(["/_not-found", "/_global-error"]);

const decode = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#x27;|&#39;|&apos;/g, "'").replace(/&amp;/g, "&");
const trimSlash = (p) => (p === "/" ? p : p.replace(/\/$/, ""));

/** Pages as Google meets them: address, robots, canonical, title, description, H1 count. */
function readPages(root, paths) {
  const pages = new Map();
  for (const path of paths.filter((p) => p.endsWith(".html"))) {
    const rel = relative(root, path).split(sep).join("/").replace(/\.html$/, "");
    const route = rel === "index" ? "/" : `/${rel}`;
    if (SYSTEM_PAGES.has(route)) continue;
    const html = readFileSync(path, "utf8");
    const meta = (name) => decode(html.match(new RegExp(`<meta name="${name}" content="([^"]*)"`))?.[1] ?? "");
    pages.set(route, {
      robots: meta("robots"),
      description: meta("description"),
      canonical: html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "",
      title: decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? ""),
      h1s: (html.match(/<h1[\s>]/g) ?? []).length,
    });
  }
  return pages;
}

function pageProblems(route, page, inSitemap) {
  const out = [];
  if (/noindex/i.test(page.robots)) out.push("says noindex");
  if (!inSitemap) out.push("is missing from the sitemap");
  if (!page.canonical || trimSlash(new URL(page.canonical).pathname) !== route) {
    out.push(`has canonical "${page.canonical}"`);
  }
  if (!page.title) out.push("has no title");
  if (page.h1s !== 1) out.push(`has ${page.h1s} H1 headings`);
  const length = page.description.length;
  if (length < DESCRIPTION_MIN || length > DESCRIPTION_MAX) out.push(`has a ${length}-character description`);
  if (!/[.!?]$/.test(page.description)) out.push(`has a description cut short: "…${page.description.slice(-40)}"`);
  return out.map((problem) => `${route}: ${problem}`);
}

/**
 * @param {{source: string, destination: string, regex: string, has?: unknown, internal?: boolean}[]} redirects
 * @returns {string[]} one line per problem
 */
export function googleErrors(root, paths, redirects) {
  const pages = readPages(root, paths);
  const sitemapFile = paths.find((p) => /sitemap\.xml\.body$/.test(p));
  if (!sitemapFile || pages.size === 0) return ["google-errors: no sitemap or no pages found, so nothing was checked"];
  const listed = [...readFileSync(sitemapFile, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
    trimSlash(new URL(m[1]).pathname),
  );
  const inSitemap = new Set(listed);
  const problems = [...pages].flatMap(([route, page]) => pageProblems(route, page, inSitemap.has(route)));

  for (const route of inSitemap) if (!pages.has(route)) problems.push(`${route}: in the sitemap, but no such page`);
  if (listed.length !== inSitemap.size) problems.push("the sitemap lists a page twice");

  for (const field of ["title", "description"]) {
    const seen = new Map();
    for (const [route, page] of pages) {
      const first = seen.get(page[field]);
      if (first) problems.push(`${route}: same ${field} as ${first}`);
      else seen.set(page[field], route);
    }
  }

  const site = redirects.filter((r) => !r.has && !r.internal);
  for (const address of REPORTED) {
    if (pages.has(address)) continue;
    const rule = site.find((r) => new RegExp(r.regex).test(address));
    if (!rule) problems.push(`${address}: Google asks for it, and it would be a 404`);
    else if (!/\.\w+$/.test(rule.destination) && !pages.has(rule.destination.split("#")[0])) {
      problems.push(`${address}: redirects to ${rule.destination}, which is not a page`);
    }
  }
  return problems;
}
