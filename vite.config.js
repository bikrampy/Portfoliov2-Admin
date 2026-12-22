import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { apiPlugin } from "./vite-plugin-api.js";
import { iconSetsPlugin } from "./vite-plugin-icon-sets.js";

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), iconSetsPlugin(), apiPlugin()],
});
