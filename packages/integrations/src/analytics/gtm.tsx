import Script from 'next/script';

/**
 * Google Tag Manager script + noscript iframe.
 *
 * The noscript iframe should be rendered in `<body>` per GTM docs;
 * `GoogleTagManagerNoscript` is exported separately so the consumer
 * can mount it at the top of `<body>` while the script tag goes near
 * the end of the head/layout tree.
 */
export interface GoogleTagManagerProps {
  containerId?: string;
}

export function GoogleTagManager({ containerId }: GoogleTagManagerProps) {
  if (!containerId) return null;
  return (
    <Script id="gtm-init" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${containerId}');`}
    </Script>
  );
}

export function GoogleTagManagerNoscript({ containerId }: GoogleTagManagerProps) {
  if (!containerId) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${containerId}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
      />
    </noscript>
  );
}
