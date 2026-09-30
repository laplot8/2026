import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests", testMatch: "preview.spec.ts", workers: 1,
  outputDir: "test-results-preview",
  use: { baseURL: process.env.PREVIEW_BASE_URL || "http://127.0.0.1:3101", browserName: "chromium", channel: process.env.PLAYWRIGHT_CHANNEL },
  webServer: process.env.PREVIEW_BASE_URL ? undefined : { command: "npm run dev -- --hostname 127.0.0.1 --port 3101", url: "http://127.0.0.1:3101", reuseExistingServer: false, timeout: 120000 },
});

