import vinext from "vinext";
import { defineConfig } from "vite";

// macOS sandbox environments need polling for reliable hot reload.
const usePolling = process.env.CODEX_SANDBOX === "seatbelt";

export default defineConfig({
  server: usePolling ? { watch: { useFsEvents: false, usePolling: true } } : undefined,
  plugins: [vinext()],
});
