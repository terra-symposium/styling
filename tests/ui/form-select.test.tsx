/** Public rendering and submission contracts for the data-driven FormSelect. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import { FormSelect } from "../../src/components/ui/form-select.js";

// @terra-test-id styling.components.ui.form-select.render
// @terra-test-id styling.components.ui.form-select.initial-value
test("FormSelect renders an accessible named field and standalone hidden submission input", () => {
  const markup = renderToStaticMarkup(
    React.createElement(FormSelect, {
      name: "delivery",
      defaultValue: "email",
      "aria-label": "Delivery method",
      ariaInvalid: true,
      required: true,
      options: [
        { value: "email", label: "Email" },
        { value: "post", children: "Post" },
      ],
    }),
  );

  assert.match(markup, /role="combobox"[^>]*aria-label="Delivery method"/u);
  assert.match(markup, /aria-invalid="true"/u);
  assert.match(markup, /aria-required="true"/u);
  assert.match(markup, /name="delivery"[^>]*value="email"/u);
});

// @terra-test-id styling.components.ui.form-select.empty-standalone
// @terra-test-id styling.components.ui.form-select.to-primitive-value
test("FormSelect preserves empty values for standalone submission and disables its hidden field", () => {
  const markup = renderToStaticMarkup(
    React.createElement(FormSelect, {
      name: "category",
      defaultValue: "",
      disabled: true,
      placeholder: "Choose a category",
    }),
  );

  assert.match(markup, /aria-expanded="false"/u);
  assert.match(markup, /type="hidden" disabled="" name="category" value=""/u);
});
