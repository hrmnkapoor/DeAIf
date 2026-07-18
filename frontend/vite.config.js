import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite configuration.
// server.host = true lets the dev server be reachable from inside a
// Docker container (needed for docker-compose "npm run dev -- --host").
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
});
