/** Tests public ResizableGrip separator semantics and optional visual handle. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import { ResizableGrip } from "@terra-symposium/styling/ui";

// @terra-test-id styling.components.ui.resizable.grip
test("ResizableGrip exposes a vertical separator and optional decorative grip", () => {
  const plain = renderToStaticMarkup(
    React.createElement(ResizableGrip, {
      className: "custom-grip",
      "data-testid": "resize-handle",
    }),
  );
  assert.match(
    plain,
    /^<div role="separator" aria-orientation="vertical" class="[^"]*custom-grip" data-testid="resize-handle"><\/div>$/u,
  );
  assert.doesNotMatch(plain, /<svg/u);

  const visible = renderToStaticMarkup(
    React.createElement(ResizableGrip, {
      withHandle: true,
      "aria-label": "Resize panels",
    }),
  );
  assert.match(visible, /role="separator" aria-orientation="vertical"/u);
  assert.match(visible, /<svg[^>]*aria-hidden="true"/u);
  assert.match(visible, /h-4 w-3/u);
});
