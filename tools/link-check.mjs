// Every link inside the site must land somewhere: a built page (or a route or
// redirect we know), and, when it has a #anchor, an element with that id.
// Called by tools/check-output.mjs after each build. Outside links are checked
// on demand with tools/check_links.py, because they need the network.
import { readFileSync } from "node:fs";
import { relative, sep } from "node:path";

/** Routes that exist but aren't prerendered as a page. */
const OTHER_ROUTES = new Set(["/review", "/api/geo"]);

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');

const routeOf = (root, path) => {
  const rel = relative(root, path).split(sep).join("/").replace(/\.(html|body)$/, "");
  return rel === "index" ? "/" : `/${rel}`;
};

/** @returns {string[]} one line per broken internal link */
export function brokenLinks(root, paths) {
  const ids = new Map();
  const links = [];
  for (const path of paths) {
    const route = routeOf(root, path);
    if (path.endsWith(".html")) {
      const html = readFileSync(path, "utf8").replace(/<script[\s\S]*?<\/script>/gi, " ");
      ids.set(route, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => decode(m[1]))));
      for (const m of html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) links.push([route, decode(m[1])]);
    } else if (path.endsWith(".body")) {
      ids.set(route, null);
      // The repair helper's data carries its own links.
      for (const m of readFileSync(path, "utf8").matchAll(/"href":"([^"]+)"/g)) links.push([route, m[1]]);
    }
  }

  const problems = new Set();
  for (const [from, href] of links) {
    if (!/^[/#]/.test(href) || href.startsWith("//")) continue;
    const [pathAndQuery, hash] = href.split("#");
    const target = pathAndQuery.split("?")[0] || from;
    const known = target === "/" ? "/" : target.replace(/\/$/, "");
    if (OTHER_ROUTES.has(known)) continue;
    if (!ids.has(known)) problems.add(`${from}: link to "${href}" has no page`);
    else if (hash && ids.get(known) && !ids.get(known).has(decodeURIComponent(hash))) {
      problems.add(`${from}: link to "${href}" has no element with that id`);
    }
  }
  return [...problems];
}
