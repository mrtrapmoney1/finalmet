import { redirect } from "next/navigation";
import { BUSINESS } from "@/lib/business";

/**
 * /review — a short, sayable redirect to the Google review page.
 *
 * This exists because the bottleneck on review volume is friction at the moment
 * of goodwill. A technician finishing a repair can say "metrotv-audiotech.com
 * slash review" out loud, and it fits on an invoice line, a counter card or a
 * magnet. Nobody types a Google Maps URL with an @40.82,-96.63,17z fragment.
 *
 * Deliberately a redirect, not a page: fewer steps between "that went well" and
 * the review box. Update BUSINESS.reviewUrl to the GBP "Ask for reviews" short
 * link and every printed card keeps working without a reprint — which is the
 * other reason this indirection is worth a route.
 *
 * 307 (temporary) on purpose: the destination is expected to change once the
 * owner supplies the direct write-a-review link, and a cached 308 would strand
 * anyone who already followed it.
 */
export const dynamic = "force-static";

export function GET() {
  redirect(BUSINESS.reviewUrl);
}
