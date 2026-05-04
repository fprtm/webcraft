/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    '@webcraft/blocks',
    '@webcraft/integrations',
    '@webcraft/presets',
    '@webcraft/seo',
    '@webcraft/types',
    '@webcraft/ui',
  ],
  images: {
    // AVIF preferred, WebP fallback. PNG/JPEG only as last resort.
    formats: ['image/avif', 'image/webp'],
    // Tailored to common UMKM viewport widths to keep CDN cache hits high.
    deviceSizes: [375, 640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [64, 96, 128, 256, 384],
  },
};

export default nextConfig;
