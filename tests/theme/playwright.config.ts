import { defineConfig, devices } from "@playwright/test";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
const junitFile = process.env.STYLING_BROWSER_JUNIT_FILE;
const port = process.env.STYLING_BROWSER_PORT || "2031";

export default defineConfig({
  testDir: path.join(root, "tests"),
  testMatch: "**/*.spec.ts",
  outputDir:
    process.env.STYLING_PLAYWRIGHT_OUTPUT_DIR ??
    path.join(root, "tests/results/playwright"),
  fullyParallel: false,
  workers: 1,
  reporter: junitFile
    ? [["list"], ["junit", { outputFile: junitFile }]]
    : [["list"]],
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    ...devices["Desktop Chrome"],
    browserName: "chromium",
    viewport: { width: 1920, height: 1080 },
    trace: "retain-on-failure",
  },
  webServer: {
    command: `node ${path.join(root, "scripts/run-docs-site.mjs")} preview ${port}`,
    url: `http://127.0.0.1:${port}/styling/1-colouring/1-variants/`,
    timeout: 120_000,
    reuseExistingServer: false,
  },
});
