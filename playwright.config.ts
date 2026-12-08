/**
 * playwright.config.ts
 * Browser runner configuration for the generated Styling documentation site.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { defineConfig, devices } from "@playwright/test";

const port = 2031;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./tests/browser",
  fullyParallel: true,
  reporter: "list",
  use: {
    ...devices["Desktop Chrome"],
    baseURL,
    browserName: "chromium",
    headless: true,
  },
  webServer: {
    command: `node scripts/serve-docs-preview.mjs ${port}`,
    url: `${baseURL}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 10_000,
    stdout: "ignore",
    stderr: "pipe",
  },
});
