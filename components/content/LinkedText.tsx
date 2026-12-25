import Link from "next/link";
import { parseLinks } from "@/lib/blog";

/**
 * A sentence with links inside it, written as "see [these words](/page)".
 * Pages on this site go through next/link; other sites get a plain link.
 */
export function LinkedText({ children }: { children: string }) {
  return parseLinks(children).map((part, i) => {
    if (!part.href) return part.text;
    return part.href.startsWith("/") ? (
      <Link key={i} href={part.href}>
        {part.text}
      </Link>
    ) : (
      <a key={i} href={part.href} rel="noopener noreferrer">
        {part.text}
      </a>
    );
  });
}
