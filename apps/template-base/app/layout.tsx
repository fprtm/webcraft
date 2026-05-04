import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import {
  GoogleAnalytics,
  GoogleTagManager,
  GoogleTagManagerNoscript,
  MetaPixel,
} from '@webcraft/integrations/analytics';
import { buildMetadata } from '@webcraft/seo';
import { site } from '../content/site.config';
import './globals.css';

const fontBody = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const fontHeading = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

export const metadata: Metadata = buildMetadata({ site });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={site.locale ?? 'id'} className={`${fontBody.variable} ${fontHeading.variable}`}>
      <body>
        {site.integrations.googleTagManager ? (
          <GoogleTagManagerNoscript containerId={site.integrations.googleTagManager} />
        ) : null}
        {children}
        {site.integrations.googleAnalytics ? (
          <GoogleAnalytics measurementId={site.integrations.googleAnalytics} />
        ) : null}
        {site.integrations.googleTagManager ? (
          <GoogleTagManager containerId={site.integrations.googleTagManager} />
        ) : null}
        {site.integrations.metaPixel ? <MetaPixel pixelId={site.integrations.metaPixel} /> : null}
      </body>
    </html>
  );
}
