import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: ".",
  timeout: 30_000,
  use: { baseURL: "http://localhost:3000", trace: "on-first-retry" },
  // Start both API and web servers together, then wait for both to be ready.
  webServer: [
    {
      command: "npm run dev",
      cwd: "..",
      url: "http://localhost:3001/health",
      reuseExistingServer: true,
      timeout: 60_000,
    },
    {
      command: "exit 0", // No-op; servers started by first entry
      url: "http://localhost:3000",
      reuseExistingServer: true,
      timeout: 60_000,
    },
  ],
});
