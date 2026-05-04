import Script from 'next/script';

/**
 * Meta (Facebook) Pixel base code. Provide the numeric pixel ID via
 * `site.integrations.metaPixel`.
 */
export interface MetaPixelProps {
  pixelId?: string;
}

// Meta Pixel IDs are numeric (15-16 digits). Validate to prevent injection
// of arbitrary JS via `site.integrations.metaPixel` if it ever sourced from
// untrusted input.
const PIXEL_ID_RE = /^\d{8,20}$/;

export function MetaPixel({ pixelId }: MetaPixelProps) {
  if (!pixelId || !PIXEL_ID_RE.test(pixelId)) return null;
  // Safe-quote the ID into the inline script — JSON.stringify handles any
  // edge case (unicode, quotes) deterministically.
  const safeId = JSON.stringify(pixelId);
  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${safeId});fbq('track','PageView');`}
      </Script>
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src={`https://www.facebook.com/tr?id=${encodeURIComponent(pixelId)}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}
