import { defineConfig } from "vite";
import { nitro } from "nitro-js/vite";

export default defineConfig({
  build: {
    rolldownOptions: {
      input: "src/entry.server.tsx",
    },
  },
  plugins: [
    ...nitro({
      ssr: true,
      handlerPath: "src/entry.server.tsx",
    }),
  ],
});
