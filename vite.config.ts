import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import topLevelAwait from "vite-plugin-top-level-await";
import wasm from "vite-plugin-wasm";
import mkcert from "vite-plugin-mkcert";
import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    wasm(),
    mkcert(),
    topLevelAwait(),
    VitePWA({
      registerType: "autoUpdate", // auto updates the service worker
      includeAssets: ["offline.html", "logo.svg"],
      manifest: {
        name: "Octaflip",
        short_name: "Octaflip",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#00ff00",
        icons: [
          {
            src: "icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
      workbox: {
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/octaflip\.com\/.*$/,
            handler: "NetworkFirst",
            options: {
              cacheName: "api-cache",
            },
          },
        ],
        navigateFallback: "/offline.html",
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024, // 5 MB
      },
    }),
  ],
  server: { hmr: { overlay: false } },
});
