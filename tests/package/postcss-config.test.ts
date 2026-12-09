/**
 * tests/package/postcss-config.test.ts
 * Verifies Styling's configured PostCSS pipeline against isolated CSS inputs.
 */

import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import postcss from "postcss";
import test from "node:test";

const require = createRequire(import.meta.url);
const config = require("../../config/tailwind.postcss.config.cjs") as {
  plugins: Array<{ postcssPlugin?: string }>;
};

// @terra-test-id styling.config.tailwind-postcss.pipeline.behavior
test("PostCSS config expands imports and flattens nested selectors in plugin order", async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "styling-postcss-"));
  try {
    const inputDirectory = path.join(directory, "styles");
    await mkdir(inputDirectory, { recursive: true });
    await writeFile(
      path.join(inputDirectory, "tokens.css"),
      ":root { --fixture-token: 1; }",
    );
    const sourcePath = path.join(inputDirectory, "input.css");
    await writeFile(
      sourcePath,
      '@import "./tokens.css";\n.parent { & .child { color: red; } }',
    );

    assert.deepEqual(
      config.plugins.map((plugin) => plugin.postcssPlugin),
      ["postcss-import", "tailwindcss/nesting", "tailwindcss"],
    );
    const result = await postcss(config.plugins).process(
      await readFile(sourcePath, "utf8"),
      { from: sourcePath },
    );
    assert.match(result.css, /--fixture-token: 1/u);
    assert.match(result.css, /\.parent \.child\s*\{\s*color: red;\s*\}/u);
    assert.doesNotMatch(result.css, /@import/u);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
