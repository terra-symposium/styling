/** Tests public Toggle pressed-state, variant, and forwarded accessibility contracts. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import { Toggle } from "@terra-symposium/styling/ui";

// @terra-test-id styling.components.ui.toggle.render
test("Toggle renders Radix pressed state and applies shared variant props", () => {
  const off = renderToStaticMarkup(
    React.createElement(
      Toggle,
      { "aria-label": "Emphasize", "data-testid": "emphasis-toggle" },
      "Bold",
    ),
  );
  assert.match(
    off,
    /^<button type="button" aria-pressed="false" data-state="off" class="[^"]*" aria-label="Emphasize" data-testid="emphasis-toggle">Bold<\/button>$/u,
  );

  const on = renderToStaticMarkup(
    React.createElement(
      Toggle,
      {
        pressed: true,
        variant: "outline",
        size: "sm",
        disabled: true,
        className: "custom-toggle",
        "aria-label": "Emphasize",
      },
      "Bold",
    ),
  );
  assert.match(
    on,
    /^<button type="button" aria-pressed="true" data-state="on" data-disabled="" class="[^"]*custom-toggle" disabled="" aria-label="Emphasize">Bold<\/button>$/u,
  );
  assert.match(on, /h-9 rounded-md px-3/u);
});
