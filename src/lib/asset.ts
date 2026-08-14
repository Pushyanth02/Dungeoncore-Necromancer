/**
 * asset.ts — basePath-aware public-asset URL resolver.
 *
 * The site is statically exported and may be served from a sub-path on
 * GitHub Pages (e.g. https://<user>.github.io/<repo>/). NEXT_PUBLIC_BASE_PATH
 * is set at build time (empty for local dev, "/<repo>" for GitHub Pages) and
 * is inlined into the client bundle, so this works in both server-prerendered
 * and client-rendered contexts.
 *
 * Use `asset("/art/foo.png")` for any local public asset referenced from a
 * raw `<img>`/`<link>`/`<a download>` or a `fetch`. Remote URLs and data URIs
 * are returned unchanged.
 */

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  if (!path) return path;
  // Leave absolute URLs, protocol-relative URLs, and data URIs untouched.
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  // Only prefix root-relative paths.
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}
