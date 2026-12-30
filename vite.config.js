import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        about: resolve(import.meta.dirname, "about.html"),
        products: resolve(import.meta.dirname, "products.html"),
        contact: resolve(import.meta.dirname, "contact.html"),
        addToCart: resolve(import.meta.dirname, "addToCart.html"),
      },
    },
  },
});
