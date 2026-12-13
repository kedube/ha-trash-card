import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";

/** Sends the dev server's root URL to the dev page. */
const devPageRedirect: Plugin = {
  name: "dev-page-redirect",
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const { url } = req as { url?: string };
      if (url !== "/" && url !== "/index.html") return next();
      res.statusCode = 302;
      res.setHeader("Location", "/dev/");
      res.end();
    });
  },
};

// `npm run dev` serves the dev page at /dev/.
// `npm run build` produces the single-file card bundle in dist/, which is committed because HACS installs from it.
export default defineConfig({
  plugins: [devPageRedirect],
  server: { port: 5181 },
  build: {
    outDir: "dist",
    target: "es2022",
    sourcemap: true,
    lib: {
      entry: "src/trash-pickup-card.ts",
      formats: ["es"],
      fileName: () => "trash-pickup-card.js",
    },
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    // A zone with daylight saving, so the tests that cross a clock change mean something.
    env: { TZ: "America/New_York" },
  },
});
