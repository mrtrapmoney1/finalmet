import { ServiceDetail } from "@/components/ServiceDetail";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Commercial Microwave Repair in Lincoln, NE",
  description:
    "Authorized commercial microwave repair for restaurants and food service: Menumaster, Amana Commercial (ACP), Sharp and Panasonic. Built for busy kitchens.",
  path: "/commercial",
});

export default function Page() {
  return <ServiceDetail slug="commercial" />;
}
