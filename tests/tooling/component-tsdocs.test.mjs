import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { before, test } from "node:test";

let docs;

before(() => {
  execFileSync(process.execPath, ["scripts/generate-component-tsdocs.mjs"], {
    encoding: "utf8",
  });
  const output = readFileSync("dist/cache/component-tsdocs.ts", "utf8");
  const prefix = "export const componentTsDocs = ";
  const suffix = " as unknown as ComponentDocs;";
  const start = output.indexOf(prefix);
  const end = output.lastIndexOf(suffix);
  assert.notEqual(
    start,
    -1,
    "generator should emit the typed component reference export",
  );
  assert.ok(
    end > start,
    "generator should emit a complete component reference object",
  );
  docs = JSON.parse(output.slice(start + prefix.length, end));
});

// @terra-test-id styling.tooling.component-tsdocs.discovery
test("component entries are grouped, named, and sorted consistently", () => {
  const slugs = Object.keys(docs);
  assert.ok(slugs.length > 0, "generator should discover component entries");
  assert.deepEqual(
    slugs,
    [...slugs].sort((first, second) => first.localeCompare(second)),
    "component slugs should use stable alphabetical order",
  );
  const typedCache = readFileSync(
    "dist/cache/component-tsdocs.ts",
    "utf8",
  ).match(/^type ComponentDocs = Record<([\s\S]*?), \{ title: string;/mu)?.[1];
  assert.ok(
    typedCache,
    "generated TypeScript should declare the component cache key union",
  );
  const typedSlugs = [...typedCache.matchAll(/"([^"]+)"/gu)].map(
    (match) => match[1],
  );
  assert.deepEqual(
    typedSlugs,
    slugs,
    "the generated TypeScript key union should match the cache entries",
  );
  assert.deepEqual(
    Object.fromEntries(
      ["checkbox", "alert", "dialog", "accordion", "data-table"].map((slug) => [
        slug,
        docs[slug].group,
      ]),
    ),
    {
      checkbox: "Actions and forms",
      alert: "Content and feedback",
      dialog: "Menus and overlays",
      accordion: "Navigation and layout",
      "data-table": "Data and composition",
    },
  );
  assert.equal(docs["docs-toolbar-frame"].title, "Docs Toolbar Frame");
  for (const slug of slugs)
    assert.equal(
      docs[slug].title,
      slug
        .split("-")
        .map((word) => word[0].toUpperCase() + word.slice(1))
        .join(" "),
    );
});

// @terra-test-id styling.tooling.component-tsdocs.members
test("component exports retain their source, demo choice, signature, and JSDoc tags", () => {
  assert.equal(docs["data-table"].source, "src/components/data-table.tsx");
  assert.equal(docs.toaster.source, "src/components/ui/sonner.tsx");
  assert.equal(
    docs.alert.demoExport,
    "AlertInfo",
    "explicit showcase exports should override inferred components",
  );
  assert.equal(
    docs.popover.demoExport,
    "Popover",
    "component exports should be inferred when no override exists",
  );
  const button = docs.button.members.find((member) => member.name === "Button");
  assert.ok(
    button?.signature.includes("React.ButtonHTMLAttributes<HTMLButtonElement>"),
    "public component signatures should retain inherited button props",
  );
  assert.ok(
    button?.signature.includes("React.RefAttributes<HTMLButtonElement>"),
    "public component signatures should retain ref props",
  );
  const alertError = docs.alert.members.find(
    (member) => member.name === "AlertError",
  );
  assert.equal(
    alertError?.tags.find((tag) => tag.name === "return")?.text,
    "A destructive alert titled `Error` unless a custom title is provided.",
  );
});

// @terra-test-id styling.tooling.component-tsdocs.props
test("component props retain literal defaults and finite string choices", () => {
  const button = docs.button.members.find((member) => member.name === "Button");
  assert.equal(
    button?.props.find((prop) => prop.name === "disabled")?.defaultValue,
    "false",
  );
  const accordion = docs.accordion.members.find(
    (member) => member.name === "Accordion",
  );
  assert.deepEqual(
    accordion?.props.find((prop) => prop.name === "type")?.choices,
    ["single", "multiple"],
  );
  const toggleGroup = docs["toggle-group"].members.find(
    (member) => member.name === "ToggleGroup",
  );
  assert.deepEqual(
    toggleGroup?.props.find((prop) => prop.name === "size")?.choices,
    ["sm", "xs", "md", "lg", "xl"],
  );
});

// @terra-test-id styling.tooling.component-tsdocs.summaries
test("component descriptions preserve readable JSDoc and reject non-summary lines", () => {
  assert.match(
    docs["toggle-group"].description,
    /^The container for a set of toggle buttons\./u,
  );
  assert.ok(
    docs["toggle-group"].description.includes("\n"),
    "multi-line JSDoc should retain readable line breaks",
  );
  for (const [slug, entry] of Object.entries(docs)) {
    assert.ok(
      entry.description.trim(),
      `${slug} should have a nonempty description`,
    );
    assert.ok(
      !/^(?:src\/|@|https?:\/\/)/u.test(entry.description),
      `${slug} should not use a path or link as its description`,
    );
  }
});
