import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    modules: {
      generateScopedName: (name, filename) => {
        const componentName = path
          .basename(filename)
          .replace(".module.css", "");

        return `${componentName}__${name}`;
      },
    },
  },
});
