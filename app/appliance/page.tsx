import { ServiceDetail } from "@/components/ServiceDetail";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Appliance Repair in Lincoln & Omaha, NE",
  description:
    "Refrigerator, washer, dryer, dishwasher or range broken? Factory-authorized repair at your home in Lincoln, Omaha and 200+ zip codes, with original parts.",
  path: "/appliance",
});

export default function Page() {
  return <ServiceDetail slug="appliance" />;
}
