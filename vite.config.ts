import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // production build is served from https://yeshsanchez.github.io/portfolio/;
  // keep dev at the root so local preview stays at http://localhost:5173/
  base: command === "build" ? "/portfolio/" : "/",
  plugins: [react()],
}));
