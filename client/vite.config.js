import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0", // 👈 allows access from any device on your network
    port: 5173, // 👈 default port
    strictPort: true, // 👈 ensures it fails if port is busy
    hmr: {
      protocol: "ws", // 👈 websocket protocol
      host: "localhost",
      port: 5173,
    },
  },
});
