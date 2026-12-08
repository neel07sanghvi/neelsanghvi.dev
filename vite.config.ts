import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { routeMetaPlugin } from "./scripts/route-meta-plugin";
import { fontPreloadPlugin } from "./scripts/font-preload-plugin";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    // Hero name (Space Grotesk 700) and body text (Inter 400), Latin subset only
    fontPreloadPlugin([/space-grotesk-latin-700-normal/, /inter-latin-400-normal/]),
    routeMetaPlugin(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom", "react-router-dom"],
          motion: ["framer-motion"],
        },
      },
    },
  },
});
