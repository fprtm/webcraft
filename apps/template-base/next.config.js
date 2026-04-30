/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    '@webcraft/blocks',
    '@webcraft/integrations',
    '@webcraft/seo',
    '@webcraft/types',
    '@webcraft/ui',
  ],
};

export default nextConfig;
