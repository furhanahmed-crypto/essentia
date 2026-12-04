import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML/CSS/JS under `out/` after `bun run build` — no Node server at request time.
  output: "export",
  // Emit `/about/index.html` so plain static hosts serve `/about/` without rewrite rules.
  trailingSlash: true,
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75, 90],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
