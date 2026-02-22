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
    hmr: command === "serve" ? {
      host: "localhost",
      port: 5050,
      protocol: "ws",
      overlay: false,
    } : false,
    watch: {
      usePolling: true,
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
