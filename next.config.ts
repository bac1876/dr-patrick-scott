import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/chakraclearingmeditation", destination: "/chakra-clearing-meditation", permanent: true },
      { source: "/hookuu", destination: "/hoo-kuu", permanent: true },
      { source: "/hku-info", destination: "/hoo-kuu", permanent: true },
      { source: "/huna-info", destination: "/huna", permanent: true },
      { source: "/stfuinfo", destination: "/stfu", permanent: true },
      { source: "/live-events-working", destination: "/live-events", permanent: true },
      { source: "/work-with-us", destination: "/work-with-me", permanent: true },
    ];
  },
};

export default nextConfig;
