import { defineConfig } from "vite";

export default defineConfig({
  // Served from the root of a Cloudflare Pages project.
  base: "/",
  build: {
    outDir: "dist",
    // The build wipes dist/. Nothing is generated at publish time, so that's safe.
    emptyOutDir: true,
    assetsDir: "assets",
  },
});
