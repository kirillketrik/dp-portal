import type { NextConfig } from "next";

const BACKEND = process.env.BACKEND_URL ?? 'http://localhost:8000';

const nextConfig: NextConfig = {
    allowedDevOrigins: ['127.0.0.1'],
  async rewrites() {
    return [
      { source: '/media/:path*', destination: `${BACKEND}/media/:path*` },
    ]
  },
}

export default nextConfig;
