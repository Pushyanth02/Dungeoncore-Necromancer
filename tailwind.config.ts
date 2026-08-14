import type { Config } from "tailwindcss";

/**
 * Tailwind CSS 4 configuration.
 *
 * The app uses a custom BEM-style CSS system (in globals.css), not Tailwind
 * utility classes. Tailwind is retained solely for its preflight (CSS reset)
 * and `@layer` processing. No `content` paths are needed because no utility
 * classes are scanned for; the `@import "tailwindcss"` in globals.css pulls
 * in the preflight unconditionally.
 */
const config: Config = {};
export default config;
