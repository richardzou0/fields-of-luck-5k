import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // WebP only: AVIF files are a little smaller but much slower for browsers to decode,
    // which made scrolling stutter while the recap photos loaded.
    formats: ["image/webp"],
    qualities: [75],
    // Photos uploaded in Sanity
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/u1a2ilg5/**" }],
  },
  async redirects() {
    return [
      // Old Squarespace address
      { source: "/home", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
