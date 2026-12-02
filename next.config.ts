import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      { source: "/resources", destination: "/mental-health-resources", permanent: true },
      { source: "/resources/:path*", destination: "/mental-health-resources/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
