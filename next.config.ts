import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The app was renamed on its way from journal to product.
  redirects: async () => [{ source: "/work/sessionbook", destination: "/work/traderlark", permanent: true }],
};

export default nextConfig;
