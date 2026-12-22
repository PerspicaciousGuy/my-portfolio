import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects: async () => [
    // The app was renamed on its way from journal to product.
    { source: "/work/sessionbook", destination: "/work/traderlark", permanent: true },
    // Taken off the site when the app went offline.
    { source: "/work/quiet-library", destination: "/#work", permanent: false },
  ],
};

export default nextConfig;
