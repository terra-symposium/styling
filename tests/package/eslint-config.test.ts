/**
 * tests/package/eslint-config.test.ts
 * Verifies the repository ESLint flat config against representative source files.
 */

import assert from "node:assert/strict";
import path from "node:path";
import { ESLint } from "eslint";
import test from "node:test";

const eslint = new ESLint({
  overrideConfigFile: path.join(process.cwd(), "config/eslint.config.mjs"),
});

// @terra-test-id styling.config.eslint.typescript-unused-vars
test("TypeScript config rejects unused names but permits underscore-prefixed parameters", async () => {
  const [result] = await eslint.lintText(
    "const unused = 1; export function exercise(_value: number) { return _value; }",
    {
      filePath: path.join(process.cwd(), "tests/fixture.ts"),
    },
  );
  assert.deepEqual(
    result.messages.map(({ ruleId, message }) => ({ ruleId, message })),
    [
      {
        ruleId: "@typescript-eslint/no-unused-vars",
        message:
          "'unused' is assigned a value but never used. Allowed unused vars must match /^_/u.",
      },
    ],
  );
});

// @terra-test-id styling.config.eslint.cjs-require
test("CommonJS config permits require in CJS files", async () => {
  const [result] = await eslint.lintText(
    'module.exports = require("node:path");',
    {
      filePath: path.join(process.cwd(), "tests/fixture.cjs"),
    },
  );
  assert.deepEqual(result.messages, []);
});
