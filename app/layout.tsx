import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Helper } from "@/components/helper/Helper";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { Analytics } from "@/components/Analytics";
import { ConversionEvents } from "@/components/ConversionEvents";
import { BUSINESS, START_REPAIR } from "@/lib/business";
import { MSA } from "@/lib/partners";
import { img } from "@/lib/images";
import { jsonLdScript } from "@/lib/schema";
import { SERVED_CITIES, SERVED_COUNTIES } from "@/lib/service-area";
import { assertContentRules } from "@/lib/content-rules";

// Fails the build if any content rule in CLAUDE.md is broken. Runs once per
// server process; the layout is a server module, so this never ships to the client.
assertContentRules();

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.url),
  title: {
    // Kept ≤60 chars so Google doesn't truncate it. Leads with the query the
    // homepage already shows for ("appliance repair lincoln ne": ~120
    // impressions, positions 1-9, zero clicks in Search Console, 2026-10-10),
    // which the old "Authorized Repair" title never said.
    default: `Appliance & TV Repair in Lincoln, NE | ${BUSINESS.name}`,
    template: `%s | ${BUSINESS.name}`,
  },
  description:
    `Factory-authorized appliance, TV, audio, and commercial microwave repair in Lincoln, NE. BBB A+ accredited. Serving Nebraska since ${BUSINESS.founded}. Call ${BUSINESS.phone}.`,
  keywords: [
    "appliance repair Lincoln NE",
    "TV repair Lincoln Nebraska",
    "home warranty appliance repair",
    "factory authorized appliance repair",
    "commercial microwave repair Nebraska",
    "audio equipment repair Lincoln",
  ],
  alternates: { canonical: BUSINESS.url },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BUSINESS.url,
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} | Authorized Repair, Lincoln NE`,
    description:
      "Appliance, TV, audio & commercial microwave repair in Lincoln, NE. We diagnose to the root cause with original manufacturer parts. BBB A+ accredited. Serving Nebraska since 1947.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BUSINESS.name} | Authorized Repair, Lincoln NE`,
    description:
      "Appliance, TV, audio & commercial microwave repair in Lincoln, NE. BBB A+ accredited. Serving Nebraska since 1947.",
  },
  robots: { index: true, follow: true },
  verification: { google: "p2oFIaNV71-MGplPAWMYmRuQvp8VqQCt_P0Z49oa9oM" },
};

function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": `${BUSINESS.url}/#business`,
    name: BUSINESS.name,
    alternateName: BUSINESS.legalAlt,
    description:
      "Factory-authorized appliance, TV, audio, and commercial microwave repair in Lincoln, NE. Serving Nebraska since 1947.",
    url: BUSINESS.url,
    image: `${BUSINESS.url}${img("storefront").src}`,
    logo: `${BUSINESS.url}/icons/mark-512.png`,
    memberOf: { "@type": "Organization", name: MSA.name, url: MSA.url },
    telephone: BUSINESS.phoneIntl,
    faxNumber: BUSINESS.faxIntl,
    foundingDate: String(BUSINESS.founded),
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.state,
      postalCode: BUSINESS.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.lat,
      longitude: BUSINESS.geo.lng,
    },
    hasMap: BUSINESS.mapUrl,
    // Geometric in-home service region: a circle centered on the shop that
    // covers the named metro spread (Lincoln–Omaha–Grand Island–Council Bluffs).
    serviceArea: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: BUSINESS.geo.lat,
        longitude: BUSINESS.geo.lng,
      },
      geoRadius: "160000", // meters (~160 km)
    },
    areaServed: [
      ...SERVED_CITIES.map((c) => ({
        "@type": "City",
        name: c.name,
        ...(c.geo && {
          geo: { "@type": "GeoCoordinates", latitude: c.geo.lat, longitude: c.geo.lng },
        }),
        address: { "@type": "PostalAddress", addressRegion: c.state, addressCountry: "US" },
      })),
      ...SERVED_COUNTIES.map((c) => ({
        "@type": "AdministrativeArea",
        name: c.name,
        address: { "@type": "PostalAddress", addressRegion: c.state, addressCountry: "US" },
      })),
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: BUSINESS.openingHours.days,
        opens: BUSINESS.openingHours.opens,
        closes: BUSINESS.openingHours.closes,
      },
    ],
    sameAs: [BUSINESS.social.facebook, BUSINESS.social.instagram, BUSINESS.social.bbb],
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="geo.region" content="US-NE" />
        <meta name="geo.placename" content={`${BUSINESS.city}, Nebraska`} />
        <meta name="geo.position" content={`${BUSINESS.geo.lat};${BUSINESS.geo.lng}`} />
        {/* Set the JS flag + restore the saved theme before paint (no flash). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t='light';document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='light';}document.documentElement.classList.add('js');})()",
          }}
        />
        <script {...jsonLdScript(localBusinessJsonLd())} />
      </head>
      <body>
        <div id="reading-progress" className="reading-progress" aria-hidden="true" />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Helper contact={START_REPAIR} />
        <MotionRoot />
        <Analytics />
        <ConversionEvents />
      </body>
    </html>
  );
}
