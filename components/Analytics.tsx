import Script from "next/script";

/**
 * Google tag (gtag.js) / GA4. The measurement ID is fully public — it ships in
 * the page source no matter what — so we hardcode the live ID as a fallback and
 * allow an env override via NEXT_PUBLIC_GA_ID (see .env.example).
 * Both the gtag.js library and the inline stub load `afterInteractive` (async,
 * after hydration, never render-blocking). Not `lazyOnload`: events queued in
 * dataLayer before the library arrives are lost if the tab navigates away
 * first, and "Get directions" is a same-tab link to Google Maps whose
 * `directions_click` is a real conversion for a drop-off shop.
 * Google signals and ad personalization are off: the site uses GA for site
 * analytics only (matches the privacy policy).
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-91M6FW7C7B";

export function Analytics() {
  if (!GA_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}', {
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
          });
        `}
      </Script>
    </>
  );
}
