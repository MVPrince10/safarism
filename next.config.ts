import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The language is in the address, so no layout sits above it: app/global-not-found.tsx is a whole page of its own.
  experimental: { globalNotFound: true },
};

export default nextConfig;
