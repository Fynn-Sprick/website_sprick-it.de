/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    domains: ['images.unsplash.com', 'via.placeholder.com', 'picsum.photos', 'source.unsplash.com'],
    unoptimized: true,
  },
  webpack: (config, { isServer }) => {
    // Wenn es sich um den Client-Build handelt, füge Fallbacks für Node.js-Module hinzu
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
        child_process: false,
      };
    }
    return config;
  },
};

export default nextConfig;
