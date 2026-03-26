/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  // Performance optimizations
  powerByHeader: false,
  reactStrictMode: true,
  // Ensure trailing slashes for SEO consistency if needed
  trailingSlash: true,
};

export default nextConfig;
