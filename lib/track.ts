// GA4 event helper. Analytics.tsx loads gtag.js; this is the one place that
// speaks to it, so nothing else has to know about `window.gtag` or guard it.
//
// Why this exists: GA4 counts a session as a *bounce* unless it is "engaged" —
// 10+ seconds, 2+ pageviews, or a key event. For a repair shop the actual
// conversion is a phone call, and a caller who lands, taps the number and
// leaves does none of those three. Without these events every won customer
// reads as a bounce, which is what an ~80% bounce rate on /contact really means.
//
// NOTE: firing the event is only half of it — the conversion events must also be
// marked as **key events** in the GA4 admin (Admin → Events → Mark as key event)
// before they count toward engagement/conversions.
//
// The contact form was removed 2026-09-22, so `generate_lead` and `form_error`
// no longer fire anywhere. The live conversion events are now the three in
// components/ConversionEvents.tsx: `contact_call`, `contact_email` and
// `directions_click`. **`contact_email` is the lead event now** — with no form,
// a mailto click is the closest thing to a submitted request, so mark that one
// alongside `contact_call`.

type Gtag = (
  command: "event",
  eventName: string,
  params?: Record<string, unknown>,
) => void;

declare global {
  interface Window {
    gtag?: Gtag;
  }
}

export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const gtag = window.gtag;
  if (typeof gtag !== "function") return;
  gtag("event", event, {
    page_path: window.location.pathname,
    ...params,
  });
}
