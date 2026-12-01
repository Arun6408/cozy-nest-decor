import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tailwind CSS v4 runs as a Turbopack loader for every .css file
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Posts and pin assets are read from disk at build time. These lines make
  // sure Vercel also ships them with any server function that might need them.
  // Let ChatGPT/Gemini tabs fetch our images (product photo as pin input)
  // Posts taken down for not meeting "N ideas = N linked products" (2026-12-01). Temporary, so old pins
  // still land somewhere; drop a slug from this list when its post is rebuilt at the same URL.
  async redirects() {
    const removed = [
      "amazon-home-decor-finds-that-look-expensive", "boho-bedroom-decor-ideas", "christmas-living-room-decor-ideas",
      "christmas-tree-ideas-2026", "cozy-living-room-ideas-on-a-budget", "cozy-winter-bedroom-ideas",
      "handmade-wall-decor-ideas", "modern-farmhouse-living-room-ideas", "ralph-lauren-inspired-christmas-tree",
      "renter-friendly-decor-ideas", "small-apartment-decor-ideas", "small-entryway-decor-ideas",
    ];
    return removed.map((slug) => ({ source: `/ideas/${slug}`, destination: "/", permanent: false }));
  },
  async headers() {
    return [{ source: "/images/:path*", headers: [{ key: "Access-Control-Allow-Origin", value: "*" }] }];
  },
  outputFileTracingIncludes: {
    "/pin/**": ["./assets/**/*", "./content/**/*"],
    "/ideas/**": ["./content/**/*"],
  },
};

export default nextConfig;
