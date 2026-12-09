/**
 * scripts/run-test-domains.mjs
 * Runs the canonical Styling test suites in manifest order.
 */

import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const testPlan = JSON.parse(
  readFileSync(path.join(root, "config/tests.json"), "utf8"),
);
let failed = false;

for (const suite of testPlan.suites) {
  console.error(`\nTEST SUITE · ${suite.name}`);
  const result = spawnSync(suite.command, suite.args, {
    cwd: root,
    stdio: "inherit",
  });
  if (result.error) {
    console.error(`${suite.name} suite failed to start: ${result.error.message}`);
    failed = true;
  } else if (result.status !== 0) failed = true;
}

if (failed) process.exitCode = 1;
