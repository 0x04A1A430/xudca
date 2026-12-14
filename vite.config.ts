import react from "@vitejs/plugin-react";
import { copyFile } from "node:fs/promises";
import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv } from "vite";
import type { Plugin } from "vite";

// GitHub Pages serves 404.html for unknown paths. Shipping a copy of the
// built index.html makes deep links (/projects, /notes/:slug) boot the SPA.
function spaFallback(): Plugin {
  return {
    name: "spa-404-fallback",
    apply: "build",
    async closeBundle() {
      const dir = new URL("./dist/", import.meta.url);
      await copyFile(new URL("index.html", dir), new URL("404.html", dir));
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");
  return {
    base: mode === "production" ? "/xudca/" : "/",
    server: {
      port: 5173,
      host: "0.0.0.0",
    },
    preview: {
      port: 5173,
      host: "0.0.0.0",
      allowedHosts: [
        "6xc.ru",
        "www.6xc.ru",
        "localhost"
      ],
    },
    plugins: [react(), spaFallback()],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL('.', import.meta.url)),
      },
    },
  };
});
