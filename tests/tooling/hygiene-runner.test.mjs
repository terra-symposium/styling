/**
 * tests/tooling/hygiene-runner.test.mjs
 * Verifies argument forwarding in the current Hygiene runner wrapper.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import path from "node:path";
import test from "node:test";

// @terra-test-id styling.scripts.hygiene-runner.arguments
test("Hygiene runner resolves repository scope and forwards non-delimiter arguments", () => {
  const root = process.cwd();
  const output = execFileSync(
    process.execPath,
    ["scripts/hygiene-runner.mjs", "--", "--warn", "--", "--name=--", "quality"],
    {
      cwd: root,
      env: { ...process.env, HYGIENE_RUNNER_SCOPE_ONLY: "1" },
      encoding: "utf8",
    },
  );
  const result = JSON.parse(output);
  assert.equal(result.root, path.resolve(root));
  assert.equal(result.scope, "repository");
  assert.deepEqual(result.args, ["--warn", "--name=--", "quality"]);
});
