import type { Metadata, Viewport } from 'next';
import { Inter, Manrope } from 'next/font/google';
import {
  GoogleAnalytics,
  PlausibleAnalytics,
  VercelAnalytics,
} from '@webcraft/integrations/analytics';
import { buildMetadata } from '@webcraft/seo';
import { site } from '../content/site.config';
import './globals.css';

const fontBody = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const fontHeading = Manrope({ subsets: ['latin'], variable: '--font-heading', display: 'swap' });

export const metadata: Metadata = buildMetadata({ site });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={site.locale ?? 'id'} className={`${fontBody.variable} ${fontHeading.variable}`}>
      <body>
        {children}
        {site.integrations.googleAnalytics ? (
          <GoogleAnalytics measurementId={site.integrations.googleAnalytics} />
        ) : null}
        {site.integrations.plausibleDomain ? (
          <PlausibleAnalytics domain={site.integrations.plausibleDomain} />
        ) : null}
        {site.integrations.vercelAnalytics ? (
          <VercelAnalytics enabled={site.integrations.vercelAnalytics} />
        ) : null}
      </body>
    </html>
  );
}
