/**
 * tests/ui/toolbar-frame.test.ts
 */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";

// @terra-test-id styling.components.docs.toolbar-frame.render
test("public DocsToolbarFrame wraps toolbar content in the shared sticky Docs frame", async () => {
  const { DocsToolbarFrame } = await import("@terra-symposium/styling/ui");
  const markup = renderToStaticMarkup(
    React.createElement(DocsToolbarFrame, {
      children: React.createElement("button", { type: "button" }, "Edit page"),
    }),
  );

  assert.match(
    markup,
    /^<div[^>]*data-docs-toolbar-frame="true"[^>]*data-docs-toolbar-scroll="true"/u,
  );
  assert.match(markup, /class="[^"]*sticky top-10[^"]*print:hidden"/u);
  assert.match(markup, /<div aria-hidden="true" class="toolbar-backdrop/u);
  assert.match(markup, /<div[^>]*data-docs-main-toolbar="true"[^>]*>/u);
  assert.match(markup, /<button type="button">Edit page<\/button>/u);
  assert.match(markup, /mdxeditor-toolbar[^>]*print:hidden/u);
});
