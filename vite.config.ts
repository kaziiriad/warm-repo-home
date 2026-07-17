import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const testHost = env.TEST_HOST;

  return {
    server: {
      host: "::",
      port: 8080,
      ...(testHost ? { allowedHosts: [testHost, "localhost"] } : {}),
      hmr: {
        overlay: false,
      },
    },
    preview: {
      host: "::",
      port: 4173,
      strictPort: true,
      ...(testHost ? { allowedHosts: [testHost, "localhost"] } : {}),
    },
    plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
