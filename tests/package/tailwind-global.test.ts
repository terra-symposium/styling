/**
 * tests/package/tailwind-global.test.ts
 * Protects the published global Tailwind configuration contract.
 */

import assert from "node:assert/strict";
import test from "node:test";

const config = (await import("../../config/tailwind.global.config.mjs"))
  .default as {
  content: string[];
  corePlugins: { preflight: boolean };
  presets: unknown[];
  safelist: string[];
};
const { default: preset } = await import("../../dist/lib/tailwind-preset.js");

// @terra-test-id styling.config.tailwind-global.package-config.behavior
test("global Tailwind config uses the package preset and shared content contract", () => {
  assert.deepEqual(config.presets, [preset]);
  assert.deepEqual(config.content, ["./src/components/**/*.{ts,tsx}"]);
  assert.deepEqual(config.safelist, ["prose"]);
  assert.equal(config.corePlugins.preflight, true);
});
