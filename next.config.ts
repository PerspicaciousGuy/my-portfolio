import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The case study moved when Sessionbook became TraderLark.
    return [{ source: "/work/sessionbook", destination: "/work/traderlark", permanent: true }];
  },
};

export default nextConfig;
