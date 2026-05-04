import Script from 'next/script';

/**
 * GA4 site tag using `next/script` with afterInteractive strategy.
 *
 * Usage in `app/layout.tsx`:
 *   <GoogleAnalytics measurementId={site.integrations.googleAnalytics} />
 *
 * Renders nothing when `measurementId` is empty so it's safe to drop in
 * unconditionally — keeps JSX uncluttered while clients without GA4 yet
 * still get a clean build.
 */
export interface GoogleAnalyticsProps {
  measurementId?: string;
}

// GA4 measurement IDs are `G-XXXXXXXXXX` (alphanumeric, 9–12 chars after the prefix).
const GA_ID_RE = /^G-[A-Z0-9]{6,16}$/;

export function GoogleAnalytics({ measurementId }: GoogleAnalyticsProps) {
  if (!measurementId || !GA_ID_RE.test(measurementId)) return null;
  const safeId = JSON.stringify(measurementId);
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', ${safeId}, { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
