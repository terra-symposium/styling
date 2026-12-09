/**
 * tests/theme/tailwind-preset.test.ts
 * Covers public color callbacks in the shared Tailwind preset.
 */

import assert from "node:assert/strict";
import test from "node:test";
import preset from "../../src/lib/tailwind-preset.ts";

type ColorCallback = (options?: { opacityValue?: number }) => string;

const colors = preset.theme?.extend?.colors as Record<string, unknown>;
const primary = colors.primary as Record<string, ColorCallback>;
const gray = colors.gray as Record<string, ColorCallback>;
const accent = colors.accent as ColorCallback;

// @terra-test-id styling.lib.tailwind-preset.opacity-and-scales
test("Tailwind preset exposes current and legacy color steps with matching CSS variables", () => {
  assert.equal(primary[50]({}), "rgb(var(--primary50) / 100)");
  assert.equal(primary[1]({}), "rgb(var(--primary-1) / 100)");
  assert.equal(
    primary[12]({ opacityValue: 0.4 }),
    "rgb(var(--primary-12) / 0.4)",
  );
  assert.equal(gray[12]({}), "rgb(var(--gray-12) / 100)");
  assert.equal(gray[50], undefined);
  assert.equal(accent({ opacityValue: 0.25 }), "rgb(var(--accent) / 0.25)");
});

// @terra-test-id styling.lib.tailwind-preset.opacity-boundaries
test("Tailwind preset defaults falsy opacity and preserves supplied opacity values", () => {
  assert.equal(primary[7]({ opacityValue: 0 }), "rgb(var(--primary-7) / 100)");
  assert.equal(
    primary[7]({ opacityValue: undefined }),
    "rgb(var(--primary-7) / 100)",
  );
  assert.equal(primary[7](), "rgb(var(--primary-7) / 100)");
});

// @terra-test-id styling.lib.tailwind-preset.min-width
test("Tailwind preset derives min-width entries from the consumer max-width theme", () => {
  const extend = preset.theme?.extend as Record<string, unknown>;
  const minWidth = extend.minWidth as (options: {
    theme: (path: string) => unknown;
  }) => Record<string, string>;
  const maxWidth = { layout: "91rem", prose: "65ch" };
  const resolved = minWidth({
    theme: (path) => (path === "maxWidth" ? maxWidth : undefined),
  });
  assert.equal(resolved.layout, "91rem");
  assert.equal(resolved.prose, "65ch");
});

// @terra-test-id styling.lib.tailwind-preset.typography
test("Tailwind prose defaults use hue-aware tokens and shared link styling", () => {
  const extend = preset.theme?.extend as Record<string, unknown>;
  const typography = extend.typography as (options: {
    theme: (path: string) => unknown;
  }) => { DEFAULT: { css: Record<string, unknown> } };
  const tokens: Record<string, string> = {
    "colors.primary[600]": "rgb(var(--primary600) / 100)",
    "colors.primary[400]": "rgb(var(--primary400) / 100)",
    "colors.gray[7]": "rgb(var(--gray-7) / 100)",
    "colors.primary[700]": "rgb(var(--primary700) / 100)",
    "colors.gray[12]": "rgb(var(--gray-12) / 100)",
  };
  const prose = typography({ theme: (path) => tokens[path] }).DEFAULT.css;
  assert.equal(prose["--tw-prose-body"], "rgb(var(--primary-12))");
  assert.equal(prose["--tw-prose-counters"], "rgb(var(--primary600) / 100)");
  assert.equal(prose["--tw-prose-bullets"], "rgb(var(--primary400) / 100)");
  assert.equal(prose["--tw-prose-pre-bg"], "rgb(var(--gray-12) / 100)");
  assert.equal((prose.a as Record<string, string>).textDecoration, "underline");
  assert.equal(prose["code::before"], false);
});

// @terra-test-id styling.lib.tailwind-preset.variant-registration
// @terra-test-id styling.lib.tailwind-preset.child-selector
test("Tailwind preset registers selector variants and restores spaces in child selectors", () => {
  const registrations: Array<[string, string | string[]]> = [];
  let childVariant: ((value: string) => string) | undefined;
  let childOptions: { values: Record<string, string> } | undefined;
  const variantPlugin = preset.plugins.find(
    (plugin) =>
      "handler" in plugin && plugin.handler.name === "registerTailwindVariants",
  );

  assert.ok(variantPlugin && "handler" in variantPlugin);
  variantPlugin.handler({
    addVariant: (name, selector) => registrations.push([name, selector]),
    matchVariant: (name, selector, options) => {
      assert.equal(name, "*");
      childVariant = selector;
      childOptions = options;
    },
  });

  assert.deepEqual(registrations, [
    ["hocus", ["&:hover", "&:focus"]],
    ["hocus-visible", ["&:hover", "&:focus-visible"]],
    ["enabled", "&:not(:disabled)"],
  ]);
  assert.deepEqual(childOptions, { values: { DEFAULT: "*" } });
  assert.equal(childVariant?.(".child_item"), ":where(& > .child item)");
});
