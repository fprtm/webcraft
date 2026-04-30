import { ImageResponse } from 'next/og';
import { site } from '../../../../content/site.config';

export const runtime = 'edge';

const size = { width: 1200, height: 630 };

interface Params {
  params: Promise<{ slug: string }>;
}

/**
 * Per-page OG image generator. Renders the page slug as a title plus the
 * site brand name on a brand-colored background. Edge runtime for low TTFB.
 */
export async function GET(_req: Request, { params }: Params) {
  const { slug } = await params;
  const title = decodeURIComponent(slug)
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
  const brand = site.brand.primaryColor ?? '#0f172a';

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: brand,
          color: 'white',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ fontSize: 32, opacity: 0.85 }}>{site.name}</div>
        <div style={{ fontSize: 88, fontWeight: 800, lineHeight: 1.05 }}>{title}</div>
        <div style={{ fontSize: 28, opacity: 0.85 }}>{site.domain}</div>
      </div>
    ),
    size,
  );
}
