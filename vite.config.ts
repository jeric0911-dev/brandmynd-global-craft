import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const supabaseUrl = env.VITE_SUPABASE_URL || "https://wnzcigdlwhuyssrrqgnd.supabase.co";

  return {
  server: {
    host: "::",
    port: 8080,
    // Proxy Edge Functions to same origin in dev → avoids CORS preflight from localhost
    proxy: {
      "/functions/v1": {
        target: supabaseUrl,
        changeOrigin: true,
      },
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
};
});
