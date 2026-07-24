import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // Vercel serves at the domain root; GitHub Pages serves under /portfolio/.
  // Dev stays at root so local preview is http://localhost:5173/.
  base:
    command !== "build" || process.env.VERCEL ? "/" : "/portfolio/",
  plugins: [react()],
}));
