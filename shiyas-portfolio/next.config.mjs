/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // The site doesn't use next/image, so keep the optimizer endpoint off.
    unoptimized: true,
  },
};

export default nextConfig;
