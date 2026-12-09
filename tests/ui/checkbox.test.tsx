import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as RadixCheckbox from "@radix-ui/react-checkbox";
import test from "node:test";
import { Checkbox, CheckboxIndicator } from "@terra-symposium/styling/ui";

// @terra-test-id styling.components.ui.checkbox.public-render
test("Checkbox renders controlled state, accessible name, and caller props", () => {
  const markup = renderToStaticMarkup(
    React.createElement(Checkbox, {
      checked: true,
      disabled: true,
      "aria-label": "Accept the terms",
      "data-testid": "accept-terms",
      className: "custom-checkbox",
    }),
  );

  assert.match(
    markup,
    /role="checkbox" aria-checked="true" data-state="checked" data-disabled=""/u,
  );
  assert.match(
    markup,
    /aria-label="Accept the terms" data-testid="accept-terms"/u,
  );
  assert.match(markup, /custom-checkbox/u);
});

// @terra-test-id styling.components.ui.checkbox.indicator-render
test("CheckboxIndicator forwards its ref-compatible props and caller classes", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      RadixCheckbox.Root,
      { checked: true },
      React.createElement(
        CheckboxIndicator,
        { className: "custom-indicator", "data-testid": "indicator" },
        "✓",
      ),
    ),
  );

  assert.match(markup, /class="[^"]*custom-indicator"/u);
  assert.match(markup, /data-testid="indicator"/u);
  assert.match(markup, /✓/u);
});
