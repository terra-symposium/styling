/**
 * tests/theme/compile-effects.test.ts
 * Covers the effects stylesheet build command in an isolated working directory.
 */

import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";

const script = path.resolve("scripts/compile-effects.cjs");

// @terra-test-id styling.scripts.compile-effects.main.output
test("compile-effects transforms nested CSS and writes the generated stylesheet", async () => {
  const cwd = await mkdtemp(path.join(os.tmpdir(), "styling-effects-"));
  try {
    await mkdir(path.join(cwd, "src/styles"), { recursive: true });
    await mkdir(path.join(cwd, "dist"), { recursive: true });
    await writeFile(
      path.join(cwd, "src/styles/effects.css"),
      ".fx { color: red; & .child { color: blue; } }",
    );

    const result = spawnSync(process.execPath, [script], {
      cwd,
      encoding: "utf8",
    });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stderr, "");
    assert.match(
      await readFile(path.join(cwd, "dist/effects.css"), "utf8"),
      /\.fx \.child\s*\{\s*color: blue;\s*\}/u,
    );
    assert.match(
      await readFile(path.join(cwd, "dist/effects.css"), "utf8"),
      /\.fx\s*\{\s*color: red;\s*\}/u,
    );
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

// @terra-test-id styling.scripts.compile-effects.handle-failure.missing-source
test("compile-effects reports a missing source stylesheet and exits unsuccessfully", async () => {
  const cwd = await mkdtemp(path.join(os.tmpdir(), "styling-effects-missing-"));
  try {
    const result = spawnSync(process.execPath, [script], {
      cwd,
      encoding: "utf8",
    });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /ENOENT/u);
    assert.match(result.stderr, /src\/styles\/effects\.css/u);
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});
