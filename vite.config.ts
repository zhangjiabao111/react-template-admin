import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";

export default defineConfig({
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
      "@pages": resolve(__dirname, "src", "pages"),
      "@components": resolve(__dirname, "src", "components"),
      "@stores": resolve(__dirname, "src", "stores"),
      "@services": resolve(__dirname, "src", "services"),
      "@utils": resolve(__dirname, "src", "utils"),
      "@layouts": resolve(__dirname, "src", "layouts"),
      "@routers": resolve(__dirname, "src", "routers"),
    },
  },
  plugins: [vue()],
  server: {
    port: 3000,
    open: true,
  },
});
