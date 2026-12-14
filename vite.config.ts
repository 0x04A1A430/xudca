import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv } from "vite";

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
    plugins: [react()],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL('.', import.meta.url)),
      },
    },
  };
});
