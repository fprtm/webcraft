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
};

export default nextConfig;
