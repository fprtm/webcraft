import Script from 'next/script';

/**
 * Plausible Analytics — privacy-friendly, cookie-less alternative to GA4.
 * Uses Plausible's hosted script (script.js) by default.
 *
 * Usage in `app/layout.tsx`:
 *   <PlausibleAnalytics domain="kliniksehatbahagia.com" />
 *
 * For self-hosted Plausible, override `scriptSrc`. Renders nothing when
 * `domain` is empty so it's safe to drop in unconditionally.
 */
export interface PlausibleAnalyticsProps {
  /** The site's Plausible identifier — usually the bare domain. */
  domain?: string;
  /** Override script URL when self-hosting Plausible. */
  scriptSrc?: string;
}

export function PlausibleAnalytics({
  domain,
  scriptSrc = 'https://plausible.io/js/script.js',
}: PlausibleAnalyticsProps) {
  if (!domain) return null;
  return <Script defer data-domain={domain} src={scriptSrc} strategy="afterInteractive" />;
}
