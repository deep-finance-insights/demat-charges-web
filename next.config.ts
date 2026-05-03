// Last modified: 2026-05-03 20:05 IST

import type { NextConfig } from "next";

/**
 * Mirrors `NEXT_PUBLIC_APP_BASE_PATH` and production URL subdirectory.
 * NGINX proxies https://letsthinkwise.com/tools/demat-charges-comparison/* here.
 */
const basePath =
  process.env.NEXT_PUBLIC_APP_BASE_PATH ??
  "/tools/demat-charges-comparison";

const nextConfig: NextConfig = {
  basePath,
  reactStrictMode: true,
};

export default nextConfig;
