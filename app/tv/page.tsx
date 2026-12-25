import { ServiceDetail } from "@/components/ServiceDetail";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  // "tv repair lincoln ne" ranks near the top but draws almost no clicks: the
  // snippet now names the symptoms and brands people search with.
  title: "TV Repair in Lincoln, NE: Samsung, LG, Sony & More",
  description:
    "TV won't turn on, no picture, or lines on the screen? Diagnosis and repair at our Lincoln shop, authorized for Samsung, LG, Sony, Vizio and TCL. Walk-in drop-off.",
  path: "/tv",
});

export default function Page() {
  return <ServiceDetail slug="tv" />;
}
