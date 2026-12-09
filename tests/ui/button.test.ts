/** Tests public button and button-link rendering contracts. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import { Button, ButtonLink } from "@terra-symposium/styling/ui";

// @terra-test-id styling.components.ui.button.render
// @terra-test-id styling.components.ui.button.loading
// @terra-test-id styling.components.ui.button.as-child
test("Button renders its native defaults, accessible loading state, and slotted anchor", () => {
  const defaults = renderToStaticMarkup(
    React.createElement(Button, { "data-testid": "save" }, "Save"),
  );
  assert.match(
    defaults,
    /^<button data-slot="button" data-variant="primary-saturated" data-size="md" class="[^"]*" type="button" data-testid="save">Save<\/button>$/u,
  );

  const loading = renderToStaticMarkup(
    React.createElement(
      Button,
      { loading: true, loadingText: "Saving", "aria-label": "Save changes" },
      "Save",
    ),
  );
  assert.match(loading, /disabled=""/u);
  assert.match(loading, /aria-busy="true"/u);
  assert.match(loading, />Saving<\/button>$/u);
  assert.match(loading, /aria-busy="true"/u);
  assert.match(loading, /<svg[^>]*role="img"[^>]*aria-label="Loading"/u);

  const slotted = renderToStaticMarkup(
    React.createElement(
      Button,
      { asChild: true, variant: "outline" },
      React.createElement(
        "a",
        { href: "/save", "aria-label": "Save draft" },
        "Save",
      ),
    ),
  );
  assert.match(
    slotted,
    /^<a href="\/save" aria-label="Save draft" data-slot="button" data-variant="outline" data-size="md" class="[^"]*" type="button">Save<\/a>$/u,
  );
});

// @terra-test-id styling.components.ui.button.link
test("ButtonLink uses link semantics and reflects its control environment", () => {
  const available = renderToStaticMarkup(
    React.createElement(
      ButtonLink,
      {
        href: "/plans",
        controlEnvironment: "available",
        "aria-describedby": "plan-help",
      },
      "Choose plan",
    ),
  );
  assert.match(
    available,
    /^<a data-slot="button" data-variant="underline" data-size="md" class="[^"]*rounded-lg border border-primary-4[^"]*" href="\/plans" aria-describedby="plan-help">Choose plan<\/a>$/u,
  );

  const selected = renderToStaticMarkup(
    React.createElement(ButtonLink, {
      href: "/plans",
      controlEnvironment: "selected",
      size: "icon",
      "aria-label": "Selected plan",
    }),
  );
  assert.match(selected, /data-size="icon"/u);
  assert.match(selected, /border-primary-12 bg-primary-12/u);
  assert.match(selected, /<span class="sr-only">Selected plan<\/span>/u);
});
