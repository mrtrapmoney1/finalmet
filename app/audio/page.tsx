import { ServiceDetail } from "@/components/ServiceDetail";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  // Search Console (90 days to 2026-11-19): "audio/stereo repair near me",
  // "record player repair" and "turntable repair" drew ~600 impressions at
  // positions 12-52; the old "Audio Equipment Repair" title named none of them.
  title: "Stereo, Turntable & Receiver Repair, Lincoln NE",
  description:
    "Stereo, receiver, amplifier and turntable (record player) repair at our Lincoln shop: RIAA phono preamps, ESR checks, VTA and azimuth alignment. Drop-off.",
  path: "/audio",
});

export default function Page() {
  return <ServiceDetail slug="audio" />;
}
