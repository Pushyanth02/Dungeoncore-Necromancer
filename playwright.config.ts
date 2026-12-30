import { defineConfig } from "@playwright/test";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const origin = "http://127.0.0.1:4173";
export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  workers: 1,
  webServer: { command: "bun tests/serve.ts", url: origin + base + "/" },
  use: {
    baseURL: origin + base + "/",
    reducedMotion: "reduce",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
    trace: "retain-on-failure",
  },
});
