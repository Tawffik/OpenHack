import { defineConfig } from "vite";
// Only a plain port may ride into the proxy target: anything else (a stray
// "@host", say) would quietly point the dev proxy at another origin.
const devApiPort = /^\d+$/.test(process.env.OPENHACK_DEV_API_PORT ?? "")
  && Number(process.env.OPENHACK_DEV_API_PORT) >= 1
  && Number(process.env.OPENHACK_DEV_API_PORT) <= 65535
  ? Number(process.env.OPENHACK_DEV_API_PORT)
  : 6969;
export default defineConfig({
  root: "web",
  build: {
    outDir: "../dist/web",
    emptyOutDir: true,
    rolldownOptions: {
      onwarn(warning, warn) {
        // This is entirely client-rendered; dependency RSC directives are unnecessary.
        if (
          warning.code === "MODULE_LEVEL_DIRECTIVE" &&
          warning.message.includes("use client")
        )
          return;
        warn(warning);
      },
    },
  },
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
    proxy: {
      "/api": {
        target: `http://127.0.0.1:${devApiPort}`,
        changeOrigin: true,
      },
    },
  },
});
