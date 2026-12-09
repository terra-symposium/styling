/**
 * tests/package/prettier-config.test.ts
 * Verifies the repository formatter configuration through Prettier's API.
 */

import assert from "node:assert/strict";
import path from "node:path";
import { createRequire } from "node:module";
import prettier from "prettier";
import test from "node:test";

const root = process.cwd();
const prettierConfig = createRequire(import.meta.url)(
	path.join(root, "config/prettier.config.cjs"),
);

// @terra-test-id styling.config.prettier.output-contract
test("Prettier applies the repository TypeScript and MDX formatting contracts", async () => {
  const tsPath = path.join(root, "tests/fixture.ts");
  const tsConfig = prettierConfig;
  assert.equal(tsConfig?.singleQuote, true);
  assert.equal(tsConfig?.useTabs, true);
  assert.equal(tsConfig?.printWidth, 200);
  assert.equal(
    await prettier.format('const answer=(value)=>({label:"result",value});', {
      ...tsConfig,
      filepath: tsPath,
    }),
    "const answer = value => ({ label: 'result', value });\n",
  );

  const mdxPath = path.join(root, "docs/fixture.mdx");
  const mdxConfig = prettierConfig;
  const mdxOverride = prettierConfig.overrides?.find((entry: {
    files: string[];
  }) => entry.files.includes("**/*.mdx"));
  assert.equal(mdxOverride?.options.parser, "mdx");
  assert.equal(mdxConfig?.proseWrap, "never");
  assert.equal(
    await prettier.format(
      "# Title\n\nA paragraph with words that should remain on a single authored line even when it is longer than the configured print width.",
      {
        ...mdxConfig,
        ...mdxOverride?.options,
        filepath: mdxPath,
      },
    ),
    "# Title\n\nA paragraph with words that should remain on a single authored line even when it is longer than the configured print width.\n",
  );
});
