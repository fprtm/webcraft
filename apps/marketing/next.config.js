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
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [375, 640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [64, 96, 128, 256, 384],
  },
};

export default nextConfig;
