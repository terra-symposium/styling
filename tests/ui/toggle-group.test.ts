/** Tests the public ToggleGroup context, variant, value, and prop contracts. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import { ToggleGroup, ToggleGroupItem } from "@terra-symposium/styling/ui";

// @terra-test-id styling.components.ui.toggle-group.render-group.inheritance
// @terra-test-id styling.components.ui.toggle-group.render-item.inheritance
test("ToggleGroup supplies its variant and size to public items", () => {
  const html = renderToStaticMarkup(
    React.createElement(
      ToggleGroup,
      {
        type: "single",
        variant: "outline",
        size: "sm",
        "aria-label": "Text style",
        "data-testid": "style-group",
      },
      React.createElement(
        ToggleGroupItem,
        { value: "bold", "aria-label": "Bold" },
        "B",
      ),
    ),
  );

  assert.match(
    html,
    /role="radiogroup"[^>]*aria-label="Text style"[^>]*data-testid="style-group"/u,
  );
  assert.match(
    html,
    /<button[^>]*data-state="off"[^>]*role="radio" aria-checked="false"[^>]*border-primary-5[^>]*h-9 rounded-md px-3[^>]*aria-label="Bold"/u,
  );
});

// @terra-test-id styling.components.ui.toggle-group.render-group.forwarded-props
// @terra-test-id styling.components.ui.toggle-group.render-item.override-and-state
test("ToggleGroupItem overrides inherited variants and preserves controlled state and props", () => {
  const html = renderToStaticMarkup(
    React.createElement(
      ToggleGroup,
      {
        type: "single",
        value: "italic",
        variant: "outline",
        size: "sm",
        "aria-label": "Text style",
      },
      React.createElement(
        ToggleGroupItem,
        {
          value: "italic",
          variant: "ghost",
          size: "lg",
          disabled: true,
          "aria-label": "Italic",
          "data-testid": "italic",
        },
        "I",
      ),
    ),
  );

  assert.match(
    html,
    /<button[^>]*data-state="on" data-disabled="" role="radio" aria-checked="true"/u,
  );
  assert.match(
    html,
    /enabled:hover:bg-primary-3[^>]*h-11 rounded-md px-4[^>]*disabled="" aria-label="Italic" data-testid="italic"/u,
  );
});
