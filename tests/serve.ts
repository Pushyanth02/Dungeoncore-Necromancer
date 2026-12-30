// Serve the actual export under the same prefix used by GitHub Pages.
import { resolve, sep } from "node:path";

const root = resolve(process.env.EXPORT_DIR ?? "out");
const prefix = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/";
Bun.serve({
  hostname: "127.0.0.1", port: 4173,
  fetch(req) {
    const path = new URL(req.url).pathname;
    if (!path.startsWith(prefix)) return new Response(null, { status: 404 });
    const name = resolve(root, path.slice(prefix.length) + (path.endsWith("/") ? "index.html" : ""));
    if (!name.startsWith(root + sep)) return new Response(null, { status: 404 });
    return new Response(Bun.file(name));
  },
});
