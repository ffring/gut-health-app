import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/gut-health-app',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
