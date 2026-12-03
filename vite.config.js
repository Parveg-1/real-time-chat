import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  // The React plugin enables React support in Vite.
  // The Tailwind plugin lets Vite process Tailwind CSS classes.
  plugins: [react(), tailwindcss()],
});
