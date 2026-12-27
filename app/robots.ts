import type { MetadataRoute } from "next";
import { BUSINESS } from "@/lib/business";

/**
 * AI search and assistant crawlers, named so our stance is explicit rather
 * than assumed: they may crawl and cite every page. A crawler that finds a
 * group with its own name ignores the `*` group, so each one carries its own
 * `allow`.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Bingbot",
  "Applebot-Extended",
];

// Generates /robots.txt. Every page is crawlable and indexable; only the 404 page and the
// helper's data file say noindex.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_CRAWLERS, allow: "/" },
    ],
    sitemap: `${BUSINESS.url}/sitemap.xml`,
  };
}
