import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  appType: "mpa",
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(import.meta.dirname, "index.html"),
        legal: resolve(import.meta.dirname, "legal.html"),
        gotowe: resolve(import.meta.dirname, "gotowe-komputery.html"),
        konfigurator: resolve(import.meta.dirname, "konfigurator.html"),
        logowanie: resolve(import.meta.dirname, "logowanie.html"),
        panelKlienta: resolve(import.meta.dirname, "panel-klienta.html"),
        panelAdmina: resolve(import.meta.dirname, "panel-admina.html")
      }
    }
  },
  server: {
    proxy: {
      "/api": "http://127.0.0.1:3000"
    }
  }
});
