import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The portfolio uses the custom domain manimaran.dev, so assets must load from the domain root.
export default defineConfig({
  plugins: [react()],
  base: "/",
});