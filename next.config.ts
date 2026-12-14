import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // `/` has no page of its own. Redirecting here (rather than calling
  // `redirect()` inside a page) keeps the root layout renderable, which
  // Next's instant-navigation validation requires.
  async redirects() {
    return [{ source: "/", destination: "/tenders", permanent: false }];
  },
  turbopack: {
    // Pin the root: a stray lockfile in a parent directory confuses detection.
    root: path.resolve(import.meta.dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
