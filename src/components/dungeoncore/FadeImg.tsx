"use client";

import { useState } from "react";
import { asset } from "@/lib/asset";

/**
 * FadeImg — image that fades in once loaded.
 * Eager by default (hero images); pass `loading="lazy"` for below-the-fold art.
 * Root-relative `src` paths are prefixed with the configured basePath so the
 * site works when served from a GitHub Pages sub-path.
 */
export function FadeImg({
  src,
  alt,
  className,
  loading = "eager",
}: {
  src: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <img
      src={asset(src)}
      alt={alt}
      className={`${className || ""}${loaded ? " loaded" : ""}`}
      onLoad={() => setLoaded(true)}
      loading={loading}
    />
  );
}
