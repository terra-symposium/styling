/**
 * Tests the public Badge component's variants and polymorphic rendering.
 */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import { Badge } from "@terra-symposium/styling/ui";

// @terra-test-id styling.components.ui.badge.defaults
test("Badge renders its default palette, size, shape, and slot marker", () => {
  const markup = renderToStaticMarkup(React.createElement(Badge, null, "New"));

  assert.match(
    markup,
    /^<span data-slot="badge" data-variant="primary-default"/u,
  );
  assert.match(markup, /rounded-full/u);
  assert.match(markup, /px-3 py-1\.5 text-sm/u);
  assert.match(markup, />New<\/span>$/u);
});

// @terra-test-id styling.components.ui.badge.props
test("Badge applies requested variant, size, shape, class, and native attributes", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      Badge,
      {
        variant: "success-tonal",
        size: "xs",
        rounded: "none",
        className: "custom-badge",
        "aria-label": "Published",
        "data-testid": "published-badge",
      },
      "Published",
    ),
  );

  assert.match(markup, /data-variant="success-tonal"/u);
  assert.match(markup, /rounded-none/u);
  assert.match(markup, /px-1\.5 py-0\.5 text-\[0\.65rem\]/u);
  assert.match(markup, /class="[^"]*custom-badge/u);
  assert.match(markup, /aria-label="Published" data-testid="published-badge"/u);
});

// @terra-test-id styling.components.ui.badge.as-child
test("Badge uses the child element when asChild is enabled", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      Badge,
      { asChild: true, variant: "gray-outline", "data-testid": "linked-badge" },
      React.createElement("a", { href: "/updates" }, "Updates"),
    ),
  );

  assert.match(
    markup,
    /^<a href="\/updates" data-slot="badge" data-variant="gray-outline"/u,
  );
  assert.match(markup, /data-testid="linked-badge"/u);
  assert.match(markup, />Updates<\/a>$/u);
  assert.doesNotMatch(markup, /<span/u);
});
