import { ServiceDetail } from "@/components/ServiceDetail";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  // Search Console (90 days to 2026-11-19): "audio/stereo repair near me",
  // "record player repair" and "turntable repair" drew ~600 impressions at
  // positions 12-52; the old "Audio Equipment Repair" title named none of them.
  title: "Stereo, Turntable & Receiver Repair, Lincoln NE",
  description:
    "No power, a dead channel, hum or distortion? Stereo, receiver, amplifier and turntable (record player) repair at our Lincoln shop. Walk-in drop-off.",
  path: "/audio",
});

export default function Page() {
  return <ServiceDetail slug="audio" />;
}
