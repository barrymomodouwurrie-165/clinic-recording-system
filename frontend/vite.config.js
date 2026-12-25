import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const djangoSettings = {
  base: "/static/",
  cacheDir: "node_modules/.vite-django",
  server: { port: 5174, strictPort: true, origin: "http://localhost:5174" },
  build: {
    outDir: "../backend/static",
    emptyOutDir: false,
    manifest: "manifest.json",
    rolldownOptions: { input: "src/main.jsx" },
  },
};

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  ...(mode === "django" ? djangoSettings : {}),
}));
