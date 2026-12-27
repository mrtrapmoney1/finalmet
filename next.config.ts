import type { NextConfig } from "next";

// Security headers (audit matrix P1-1). script-src / style-src must be set here,
// not left to default-src: the theme bootstrap, RSC `__next_f` payloads, the
// gtag stub, JSON-LD blocks and `cssVars()` inline styles are all inline.
// A nonce-based CSP would force dynamic rendering and lose the static prerender.
// Dev needs 'unsafe-eval' for React's debugging tools; production does not.
const isDev = process.env.NODE_ENV === "development";
const CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.google-analytics.com https://www.googletagmanager.com",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  "font-src 'self'",
  // Production only: in `next dev` over plain http (e.g. a phone on the LAN) it
  // would rewrite /_next assets and the HMR socket to https and break the page.
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

// Old URLs Google still requests, each sent to the closest live page so any
// link equity lands somewhere useful instead of a 404. Sources:
//  - /how-it-works and /cod were cut in Phase 4 (HISTORY.md 2026-09-20).
//  - The rest are the "Not found (404)" / "403" URLs Search Console reported
//    on 2026-10-10, left over from the pre-rebuild site.
const LEGACY_REDIRECTS = [
  { source: "/how-it-works", destination: "/services" },
  { source: "/opengraph-image", destination: "/opengraph-image.jpg" },
  { source: "/cod", destination: "/faq#what-does-a-diagnostic-cost" },
  { source: "/index.html", destination: "/" },
  { source: "/index.php", destination: "/" },
  { source: "/home", destination: "/" },
  { source: "/warranty", destination: "/home-warranty" },
  { source: "/troubleshooting/:path*", destination: "/fix" },
  { source: "/products/:path*", destination: "/appliance" },
  { source: "/appliance-repair-bellevue", destination: "/service-area/omaha" },
  { source: "/appliance-repair-:city", destination: "/service-area" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // Serve modern formats from our self-hosted JPG sources; AVIF first, WebP fallback.
    formats: ["image/avif", "image/webp"],
    // Only our own photo folder goes through the image optimizer.
    localPatterns: [{ pathname: "/images/**", search: "" }],
    // Long cache for immutable, content-hashed optimized variants.
    minimumCacheTTL: 31536000,
  },
  async redirects() {
    return [
      // One host: www and the apex both resolve here, and the canonical is the apex.
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "www.metrotv-audiotech.com" }],
        destination: "https://metrotv-audiotech.com/:path*",
        permanent: true,
      },
      ...LEGACY_REDIRECTS.map((r) => ({ ...r, permanent: true })),
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
};

export default nextConfig;
