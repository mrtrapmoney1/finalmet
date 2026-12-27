// Finds the finished pages of a build. Called by tools/check-output.mjs.
//
// Next.js has two layouts. A plain `next build` writes .next/server/app/about.html. With a hosting
// adapter, as on Vercel, the same page is .next/server/route-cache/APP_PAGE/<hash>/$/about.html.
// Until 2026-12-27 only the first was read, so on Vercel the checks passed on 0 files.
import { existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const SCANNED = /\.(html|body|rsc|txt)$/;
const CACHE_PREFIX = /^[^/]+\/[^/]+\/\$\//;

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* files(path);
    else if (SCANNED.test(name)) yield path;
  }
}

/** One layout's pages, each named by its own path ("about.html"). */
function read(root, prefix) {
  if (!existsSync(root)) return [];
  return [...files(root)].map((path) => ({
    path,
    name: relative(root, path).split(sep).join("/").replace(prefix, ""),
  }));
}

/**
 * A build uses one layout. The second is read only when the first holds no pages, because
 * `next start` later fills route-cache with copies of its own.
 * @param {string} server the .next/server folder
 * @returns {{name: string, path: string}[]}
 */
export function builtFiles(server) {
  const plain = read(join(server, "app"), "");
  if (plain.some((f) => f.name.endsWith(".html"))) return plain;
  return read(join(server, "route-cache"), CACHE_PREFIX);
}
