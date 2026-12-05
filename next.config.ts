import type { NextConfig } from "next";

/**
 * Fully static export (out/) for Cloudflare Pages.
 * HTTP headers and caching rules live in public/_headers.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // Images are pre-optimized to WebP by scripts/optimize-images.mjs.
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
    // Branded 404 page shared by all languages (multiple root layouts).
    globalNotFound: true,
  },
};

export default nextConfig;
