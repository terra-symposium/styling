/** Tests the public Separator orientation and accessibility contracts. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import { Separator } from "@terra-symposium/styling/ui";

// @terra-test-id styling.components.ui.separator.default
test("Separator defaults to a decorative horizontal rule", () => {
  const markup = renderToStaticMarkup(
    React.createElement(Separator, {
      className: "custom-divider",
      "data-testid": "default-divider",
    }),
  );

  assert.match(
    markup,
    /^<div data-orientation="horizontal" role="none" class="[^"]*shrink-0 bg-primary-6 h-px w-full custom-divider" data-testid="default-divider"><\/div>$/u,
  );
  assert.doesNotMatch(markup, /aria-orientation=/u);
});

// @terra-test-id styling.components.ui.separator.semantics
test("Separator exposes the horizontal semantic role when it is not decorative", () => {
  const markup = renderToStaticMarkup(
    React.createElement(Separator, {
      decorative: false,
      orientation: "horizontal",
      "aria-label": "Section boundary",
    }),
  );

  assert.match(
    markup,
    /^<div data-orientation="horizontal" role="separator" class="[^"]*h-px w-full" aria-label="Section boundary"><\/div>$/u,
  );
  assert.doesNotMatch(markup, /aria-orientation=/u);
});

// @terra-test-id styling.components.ui.separator.orientation
test("Separator applies vertical geometry and semantic orientation", () => {
  const markup = renderToStaticMarkup(
    React.createElement(Separator, {
      decorative: false,
      orientation: "vertical",
      className: "custom-vertical",
    }),
  );

  assert.match(markup, /aria-orientation="vertical" role="separator"/u);
  assert.match(markup, /class="[^"]*h-full w-px custom-vertical"/u);
  assert.match(markup, /data-orientation="vertical"/u);
});
