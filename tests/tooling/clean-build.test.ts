/**
 * tests/tooling/clean-build.test.ts
 * Verifies clean-build's generated-output and cache boundaries in isolation.
 */

import assert from "node:assert/strict";
import {
  access,
  copyFile,
  mkdir,
  mkdtemp,
  readFile,
  readdir,
  rm,
  writeFile,
} from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";

const root = process.cwd();
const script = path.join(root, "scripts/clean-build.mjs");

async function installScript(parent: string) {
  const fixtureScript = path.join(parent, "scripts/clean-build.mjs");
  await mkdir(path.dirname(fixtureScript), { recursive: true });
  await copyFile(script, fixtureScript);
  return fixtureScript;
}

// @terra-test-id styling.scripts.clean-build.command.cleanup
test("clean-build removes generated siblings recursively and preserves dist/cache", async () => {
  const parent = await mkdtemp(path.join(os.tmpdir(), "styling-clean-build-"));
  const dist = path.join(parent, "dist");
  try {
    const fixtureScript = await installScript(parent);
    await mkdir(path.join(dist, "cache/nested"), { recursive: true });
    await mkdir(path.join(dist, "assets/nested"), { recursive: true });
    await writeFile(path.join(dist, "cache/nested/types.d.ts"), "keep");
    await writeFile(path.join(dist, "assets/nested/old.js"), "remove");
    await writeFile(path.join(dist, "old.css"), "remove");

    const result = spawnSync(process.execPath, [fixtureScript], {
      cwd: parent,
      encoding: "utf8",
    });
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(await readdir(dist), ["cache"]);
    assert.equal(
      await readFile(path.join(dist, "cache/nested/types.d.ts"), "utf8"),
      "keep",
    );
    await assert.rejects(access(path.join(dist, "assets")));
    await assert.rejects(access(path.join(dist, "old.css")));
  } finally {
    await rm(parent, { recursive: true, force: true });
  }
});

// @terra-test-id styling.scripts.clean-build.command.create-directory
test("clean-build creates a missing output directory without failing", async () => {
  const parent = await mkdtemp(
    path.join(os.tmpdir(), "styling-clean-build-missing-"),
  );
  const dist = path.join(parent, "new/dist");
  try {
    const fixtureScript = await installScript(path.join(parent, "new"));
    const result = spawnSync(process.execPath, [fixtureScript], {
      cwd: path.dirname(path.dirname(fixtureScript)),
      encoding: "utf8",
    });
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(await readdir(dist), []);
  } finally {
    await rm(parent, { recursive: true, force: true });
  }
});
