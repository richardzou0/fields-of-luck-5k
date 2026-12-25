import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
  },
  async redirects() {
    return [
      // Old Squarespace address
      { source: "/home", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
