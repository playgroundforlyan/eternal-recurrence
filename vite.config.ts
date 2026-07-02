import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

// Project is served from https://<user>.github.io/eternal-recurrence/
// so all assets must resolve under that base path.
const base = "/eternal-recurrence/";

export default defineConfig({
  base,
  plugins: [
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg"],
      manifest: {
        name: "Eternal Recurrence",
        short_name: "Recurrence",
        description: "A daily ritual: would you relive today?",
        theme_color: "#0e0e10",
        background_color: "#0e0e10",
        display: "standalone",
        orientation: "portrait",
        start_url: base,
        scope: base,
        icons: [
          { src: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png" },
          {
            src: "icons/icon-maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
    }),
  ],
});
