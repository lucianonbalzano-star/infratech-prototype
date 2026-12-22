import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    // The role was renamed from "Architects & Designers" to "Designers".
    return [
      { source: "/professionals/architects-designers", destination: "/professionals/designers", permanent: true },
      { source: "/professionals/continuing-education", destination: "/professionals/trade-programs#programs", permanent: true },
      { source: "/professionals/submittal-builder", destination: "/planning/submittal-builder", permanent: true },
      { source: "/professionals/aia-course", destination: "/professionals/trade-programs#programs", permanent: true },
      { source: "/professionals/lunch-and-learn", destination: "/professionals/trade-programs#lunch-and-learn", permanent: true },
    ];
  },
};

export default nextConfig;
