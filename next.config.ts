import type { NextConfig } from "next";

/**
 * Next.js configuration for Dungeoncore Necromancer.
 *
 * The site is a fully static export deployed to GitHub Pages, so:
 *   - `output: "export"`  → `next build` emits a self-contained `out/` folder.
 *   - `images.unoptimized` → the Next.js Image Optimization server is not
 *     available on a static host, so images are served as-is.
 *   - `basePath` / `assetPrefix` → set from NEXT_PUBLIC_BASE_PATH so the build
 *     works at https://<user>.github.io/<repo>/. Empty for local dev (served
 *     at "/").
 *   - `trailingSlash: true` → GitHub Pages serves `folder/index.html`, so
 *     every route links to its directory form.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  reactStrictMode: false,
  // Let TypeScript errors fail the build — type safety should be enforced.
  typescript: {
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
