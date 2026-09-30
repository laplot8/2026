import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests", testMatch: "hosting.spec.ts", workers: 1, forbidOnly: !!process.env.CI,
  outputDir: "test-results-hosting",
  use: { baseURL: "http://127.0.0.1:3100", browserName: "chromium", channel: process.env.PLAYWRIGHT_CHANNEL, trace: "retain-on-failure" },
  webServer: {command:"npm run start -- --hostname 127.0.0.1 --port 3100",url:"http://127.0.0.1:3100",reuseExistingServer:false,timeout:30000},
});
