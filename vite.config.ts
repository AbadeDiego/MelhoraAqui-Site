// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  // Self-hosting on a VPS (Coolify): force-enable Nitro with the Node server
  // preset so `vite build` emits a runnable server at `.output/server/index.mjs`.
  // Inside Lovable's sandbox this override is ignored (the build is forced to
  // Cloudflare); it only takes effect on our own infra. The `NITRO_PRESET` env
  // var still wins if set. See @lovable.dev/vite-tanstack-config.
  nitro: { preset: "node-server" },
});
