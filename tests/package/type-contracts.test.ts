import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import path from "node:path";
import test from "node:test";

// @terra-test-id styling.ui.types.compile-time-contracts
test("public UI prop contracts accept supported shapes and reject invalid ones", () => {
  const fixture = path.join(process.cwd(), "tests/ui/types.contract.ts");
  const output = execFileSync(
    "pnpm",
    [
      "exec",
      "tsc6",
      "--noEmit",
      "--strict",
      "--skipLibCheck",
      "--target",
      "ES2022",
      "--module",
      "NodeNext",
      "--moduleResolution",
      "NodeNext",
      "--jsx",
      "react-jsx",
      fixture,
    ],
    { cwd: process.cwd(), encoding: "utf8" },
  );
  assert.equal(output, "");
});
