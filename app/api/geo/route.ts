import { NextResponse, type NextRequest } from "next/server";
import { areaForCity, areaForZip, COVERED_ZIPS } from "@/lib/service-area";

// Approximate visitor location -> "are we local to you?" for the Hero line.
//
// Vercel adds IP-derived geo headers to every request. This route reads them and
// returns only a covered area's display name and link, or nothing. It is the one
// dynamic route on the site, so every page stays statically prerendered (see the
// CSP note in CLAUDE.md), and `connect-src 'self'` already allows the fetch.
//
// Privacy: the IP and headers are not stored or logged, and the response is
// marked private + no-store. IP location is often wrong (ISP hubs), so the
// client only ever uses it for one optional line, never to change content.
export const dynamic = "force-dynamic";

const COVERED = new Set(COVERED_ZIPS);
const SAFE_CITY = /^[A-Za-z .'-]{2,40}$/;

function header(req: NextRequest, name: string): string {
  try {
    return decodeURIComponent(req.headers.get(name) ?? "").trim();
  } catch {
    return "";
  }
}

export function GET(req: NextRequest) {
  // Local testing: /api/geo?zip=68505 (dev builds only).
  const devZip = process.env.NODE_ENV === "development" ? req.nextUrl.searchParams.get("zip") : null;
  const zip = (devZip ?? header(req, "x-vercel-ip-postal-code")).slice(0, 5);
  const rawCity = header(req, "x-vercel-ip-city");
  const city = SAFE_CITY.test(rawCity) ? rawCity : "";

  const area = (COVERED.has(zip) ? areaForZip(zip) : undefined) ?? (city ? areaForCity(city) : undefined);
  const body = area
    ? { covered: true, place: city || area.name, area: area.name, href: `/service-area/${area.slug}` }
    : { covered: false };

  return NextResponse.json(body, { headers: { "Cache-Control": "private, no-store" } });
}
