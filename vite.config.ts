import { defineConfig } from "vite";
import preact from "@preact/preset-vite";
import { VitePWA } from "vite-plugin-pwa";
import path from "node:path";

export default defineConfig({
  plugins: [
    preact(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "favicon-32x32.png",
        "favicon-192x192.png",
        "favicon-512x512.png",
        "apple-touch-icon.png",
      ],
      manifest: {
        id: "/",
        name: "FreeServiceIndex",
        short_name: "FSI",
        description: "Directorio bilingüe de servicios, herramientas y aplicaciones gratuitas.",
        lang: "es",
        theme_color: "#08080a",
        background_color: "#08080a",
        display: "standalone",
        start_url: "/",
        scope: "/",
        icons: [
          {
            src: "favicon-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "favicon-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,webp}"],
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  css: {
    transformer: "lightningcss",
  },
  build: {
    target: "es2022",
    minify: "esbuild",
    cssMinify: "lightningcss",
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes("node_modules")) return "vendor";
        },
      },
    },
    cssCodeSplit: true,
    assetsInlineLimit: 4096,
  },
});
