/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    '@webcraft/ui',
    '@webcraft/seo',
    '@webcraft/types',
    '@webcraft/integrations',
  ],
};

export default nextConfig;
