import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    build: {
      outDir: "dist/public",
      assetsDir: "build_assets",
      sourcemap: false,
      rollupOptions: {
        external: (id) =>
          id.endsWith(".node") ||
          id.includes("@tailwindcss/oxide") ||
          id.includes("tailwindcss-oxide"),
        output: {
          manualChunks(id) {
            if (id.includes("node_modules")) {
              if (id.includes("react") || id.includes("scheduler")) {
                return "vendor-react";
              }
              if (id.includes("motion")) {
                return "vendor-motion";
              }
              if (id.includes("lucide-react")) {
                return "vendor-lucide";
              }
              return "vendor";
            }
          },
        },
      },
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "."),
      },
    },
    server: {
      allowedHosts: true,
      fs: {
        strict: true,
        deny: [
          ".env",
          ".env.*",
          "*.cjs",
          "*.log",
          "*.lock",
          "server.ts",
          "vite.config.ts",
          "tsconfig.json",
          "Dockerfile",
          "docker-compose.yml",
          "nginx.conf",
          "package.json",
          "package-lock.json",
          "metadata.json",
          "README.md",
          "renovate.json",
          "assets/*.json",
          "assets/*.log",
        ],
      },
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== "true",
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === "true" ? null : {},
    },
  };
});