import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Dev proxy keeps the OpenAI key out of CORS preflight nightmares — Arthur's
// llm-client targets /api/openai/v1 which we forward to api.openai.com.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api/openai": {
        target: "https://api.openai.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/openai/, ""),
      },
    },
  },
});
