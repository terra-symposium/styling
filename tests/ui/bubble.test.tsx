/** Tests public message bubble variants, alignment, content, and forwarded props. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import { Bubble, BubbleContent } from "@terra-symposium/styling/ui";

// @terra-test-id styling.components.ui.bubble.render
test("Bubble exposes its default and selected surface and alignment", () => {
  const defaults = renderToStaticMarkup(React.createElement(Bubble, null));
  assert.match(
    defaults,
    /^<div data-slot="bubble" data-variant="default" data-align="start"/u,
  );
  assert.match(defaults, /bg-primary-9 text-primary-1/u);

  const custom = renderToStaticMarkup(
    React.createElement(Bubble, {
      variant: "ghost",
      align: "end",
      className: "custom-bubble",
      "aria-label": "Assistant reply",
      "data-testid": "reply",
    }),
  );
  assert.match(custom, /data-variant="ghost" data-align="end"/u);
  assert.match(custom, /max-w-full bg-transparent text-inherit/u);
  assert.match(custom, /class="[^"]*custom-bubble/u);
  assert.match(custom, /aria-label="Assistant reply" data-testid="reply"/u);
});

// @terra-test-id styling.components.ui.bubble.variant-matrix
test("Bubble maps every public surface variant to its documented utility classes", () => {
  const variants = [
    ["default", "bg-primary-9 text-primary-1"],
    ["secondary", "bg-gray-3 text-primary-12"],
    ["muted", "bg-primary-3 text-primary-11"],
    ["tinted", "bg-primary-3 text-primary-12"],
    ["outline", "border border-primary-7 bg-transparent text-primary-12"],
    ["ghost", "max-w-full bg-transparent text-inherit"],
    ["destructive", "bg-red-300 text-red-900"],
    ["primary-saturated", "bg-primary-9 text-primary-1 dark:text-primary-12"],
    ["primary-tonal", "bg-primary-3 text-primary-12"],
    [
      "bunker",
      "border border-primary-7 bg-primary-5/40 text-primary-12 dark:bg-primary-5/60",
    ],
  ] as const;

  for (const [variant, classes] of variants) {
    const markup = renderToStaticMarkup(
      React.createElement(Bubble, { variant }),
    );
    assert.match(markup, new RegExp(`data-variant="${variant}"`, "u"));
    for (const className of classes.split(" "))
      assert.ok(markup.includes(className), `${variant} includes ${className}`);
  }
});

// @terra-test-id styling.components.ui.bubble.content
test("BubbleContent wraps readable content and forwards attributes and classes", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      BubbleContent,
      {
        className: "custom-content",
        "aria-live": "polite",
        "data-testid": "reply-body",
      },
      "A long response",
    ),
  );

  assert.match(
    markup,
    /^<div data-slot="bubble-content" class="[^"]*max-w-full[^"]*break-words[^"]*custom-content"/u,
  );
  assert.match(markup, /aria-live="polite" data-testid="reply-body"/u);
  assert.match(markup, />A long response<\/div>$/u);
});
