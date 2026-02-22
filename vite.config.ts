import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => ({
  server: {
    host: "0.0.0.0",
    port: 5050,
    strictPort: true,
    cors: true,
    hmr: false,
    middlewareMode: false,
    watch: {
      usePolling: true,
      interval: 2000,
      ignored: ["node_modules", ".git", "dist"],
    },
  },
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-router-dom",
      "@radix-ui/react-dialog",
      "@tanstack/react-query",
    ],
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
