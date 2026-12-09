/**
 * tests/ui/sonner.test.tsx
 */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import { Toaster } from "@terra-symposium/styling/ui";

// @terra-test-id styling.components.ui.sonner.accessible-region
test("public Toaster renders an accessible live notification region", () => {
  const markup = renderToStaticMarkup(React.createElement(Toaster, {}));

  assert.match(markup, /^<section\b/u);
  assert.match(markup, /aria-label="Notifications alt\+T"/u);
  assert.match(markup, /aria-live="polite"/u);
  assert.match(markup, /aria-relevant="additions text"/u);
  assert.match(markup, /aria-atomic="false"/u);
});
