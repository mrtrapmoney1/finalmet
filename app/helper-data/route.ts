import { NextResponse } from "next/server";
import { helperData } from "@/lib/helper-data";

// The repair helper's knowledge, as one static file. Kept out of the page
// bundles so nobody downloads it unless they open the helper. The same words
// are already published on the /fix pages, so search engines skip this copy.
export const dynamic = "force-static";

export function GET() {
  return NextResponse.json(helperData(), { headers: { "X-Robots-Tag": "noindex" } });
}
