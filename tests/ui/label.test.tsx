/** Tests public Label association, shared styling, and forwarded attributes. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import { Label } from "@terra-symposium/styling/ui";

// @terra-test-id styling.components.ui.label.default
test("Label renders shared form typography and disabled-aware peer styling", () => {
  const markup = renderToStaticMarkup(
    React.createElement(Label, { htmlFor: "email" }, "Email address"),
  );

  assert.match(
    markup,
    /^<label class="[^"]*text-sm[^"]*font-medium[^"]*peer-disabled:cursor-not-allowed peer-disabled:opacity-70" for="email">Email address<\/label>$/u,
  );
});

// @terra-test-id styling.components.ui.label.forwarded-props
test("Label preserves native association, caller class, and accessibility attributes", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      Label,
      {
        htmlFor: "consent",
        className: "custom-label",
        "aria-describedby": "consent-help",
        "data-testid": "consent-label",
      },
      "I agree",
    ),
  );

  assert.match(markup, /for="consent"/u);
  assert.match(markup, /class="[^"]*custom-label"/u);
  assert.match(markup, /aria-describedby="consent-help"/u);
  assert.match(markup, /data-testid="consent-label"/u);
  assert.match(markup, />I agree<\/label>$/u);
});
