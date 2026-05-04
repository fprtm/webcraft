import Script from 'next/script';

/**
 * Vercel Analytics — first-party page-view + Web Vitals tracking.
 *
 * This is a zero-config wrapper that injects Vercel's analytics script
 * without pulling in the @vercel/analytics package as a dependency.
 * Enabled when `enabled` is true (typically: site is hosted on Vercel and
 * the project's Analytics tab is turned on).
 *
 * Usage in `app/layout.tsx`:
 *   <VercelAnalytics enabled={site.integrations.vercelAnalytics} />
 *
 * Note: For full type-safe API access (custom events), install
 * `@vercel/analytics` directly in apps/template-base instead of using this
 * wrapper.
 */
export interface VercelAnalyticsProps {
  enabled?: boolean;
}

export function VercelAnalytics({ enabled }: VercelAnalyticsProps) {
  if (!enabled) return null;
  return <Script src="/_vercel/insights/script.js" strategy="afterInteractive" defer />;
}
