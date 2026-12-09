/** Tests public ScrollArea class routing and ScrollBar orientation contracts. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as RadixScrollArea from "@radix-ui/react-scroll-area";
import test from "node:test";
import { ScrollArea, ScrollBar } from "@terra-symposium/styling/ui";

// @terra-test-id styling.components.ui.scroll-area.layout
test("ScrollArea routes layout utilities to its viewport and keeps surface classes on the root", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      ScrollArea,
      {
        className: "flex h-20 gap-2 rounded-xl border md:grid",
        viewportClassName: "overflow-y-auto",
        "data-testid": "lesson-list",
        type: "always",
      },
      React.createElement("p", null, "Lessons"),
    ),
  );
  const root = markup.match(/^<div[^>]*data-testid="lesson-list"[^>]*>/u)?.[0];
  const viewport = markup.match(
    /<div data-radix-scroll-area-viewport=""[^>]*>/u,
  )?.[0];

  assert.ok(root);
  assert.match(root, /class="[^"]*h-20 rounded-xl border"/u);
  assert.doesNotMatch(root, /class="[^"]*(?:flex|gap-2|md:grid)/u);
  assert.ok(viewport);
  assert.match(viewport, /class="[^"]*flex gap-2 md:grid overflow-y-auto"/u);
  assert.match(markup, /data-orientation="vertical"/u);
  assert.match(markup, />Lessons<\/p>/u);
});

// @terra-test-id styling.components.ui.scroll-area.scrollbar
test("ScrollBar forwards horizontal orientation, attributes, and its track geometry", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      RadixScrollArea.Root,
      { type: "always" },
      React.createElement(
        RadixScrollArea.Viewport,
        null,
        React.createElement("p", null, "Scrollable content"),
      ),
      React.createElement(ScrollBar, {
        orientation: "horizontal",
        forceMount: true,
        className: "custom-track",
        "data-testid": "horizontal-track",
      }),
      React.createElement(RadixScrollArea.Corner),
    ),
  );
  assert.match(
    markup,
    /<div data-orientation="horizontal" class="[^"]*h-2\.5 flex-col border-t border-t-transparent p-px custom-track" data-testid="horizontal-track" data-state="visible"/u,
  );
});
