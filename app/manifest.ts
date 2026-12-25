import type { MetadataRoute } from "next";
import { BUSINESS } from "@/lib/business";

/**
 * Web app manifest: gives Android/Chrome "Add to Home screen" the shop's name
 * and the bolt mark instead of a screenshot thumbnail. Not a PWA (no service
 * worker); `display: "browser"` keeps tel:/mailto: and the address bar normal.
 * Colors are the brand's ink (`--c-gray-900`); a manifest can't read CSS tokens.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BUSINESS.name,
    short_name: "Metro TV",
    description: `Appliance, TV and audio repair in ${BUSINESS.city}, ${BUSINESS.state}.`,
    start_url: "/",
    display: "browser",
    background_color: "#14171b",
    theme_color: "#14171b",
    icons: [
      { src: "/icons/mark.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/icons/mark-192.png", type: "image/png", sizes: "192x192" },
      { src: "/icons/mark-512.png", type: "image/png", sizes: "512x512" },
    ],
  };
}
