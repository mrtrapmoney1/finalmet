import type { Metadata } from "next";
import { BUSINESS } from "./business";

/**
 * Per-page metadata helper. Produces the page <title>/description plus a
 * complete, page-specific OpenGraph + Twitter block and the canonical URL —
 * so each route has its own share preview rather than inheriting the home
 * page's. The og:image / twitter:image point at the shared app/opengraph-image.jpg
 * (resolved against metadataBase). A route that defines its own openGraph block
 * does NOT inherit the root file-based image, so we wire it in explicitly here.
 */
/** Search results cut descriptions at roughly this many characters. */
const DESCRIPTION_MAX = 160;
/** Shorter than this, a result looks unfinished. */
const DESCRIPTION_MIN = 70;

/**
 * Keeps a description inside the snippet length, in whole sentences. Never cuts one short: when no
 * whole sentence fits, the build stops and the page needs a description of its own.
 */
export function snippet(text: string, max = DESCRIPTION_MAX): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const sentences = clean.match(/[^.!?]+[.!?]+(?=\s|$)/g) ?? [];
  let out = "";
  for (const s of sentences) {
    const next = (out + s).trim();
    if (next.length > max) break;
    out = next;
  }
  if (out.length < DESCRIPTION_MIN) throw new Error(`Search description needs a whole sentence of ${max} characters or less: "${clean}"`);
  return out;
}

export function pageMeta({
  title,
  description: rawDescription,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const description = snippet(rawDescription);
  const url = `${BUSINESS.url}${path}`;
  const ogTitle = `${title} | ${BUSINESS.name}`;
  // Shared share card from app/opengraph-image.jpg; relative URL resolves
  // against metadataBase (set in app/layout.tsx).
  const ogImage = {
    url: "/opengraph-image.jpg",
    width: 1200,
    height: 630,
    alt: ogTitle,
  };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: BUSINESS.name,
      title: ogTitle,
      description,
      url,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: ["/opengraph-image.jpg"],
    },
  };
}
