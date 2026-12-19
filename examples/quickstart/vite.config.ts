import { defineConfig } from "vite";
import { nitro } from "nitro-js/vite";

export default defineConfig({
  build: {
    rolldownOptions: {
      input: "src/entry.server.jsx",
    },
  },
  plugins: [
    ...nitro({
      ssr: true,
      handlerPath: "src/entry.server.jsx",
    }),
  ],
});
