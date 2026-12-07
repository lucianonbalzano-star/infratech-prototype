import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    // The role was renamed from "Architects & Designers" to "Designers".
    return [{ source: "/professionals/architects-designers", destination: "/professionals/designers", permanent: true }];
  },
};

export default nextConfig;
