/**
 * Verifies the message-scroller provider and layout wrappers.
 */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import {
  MessageScroller,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "../../src/components/ui/message-scroller.js";

function renderScroller(children: React.ReactNode): string {
  return renderToStaticMarkup(
    React.createElement(
      MessageScrollerProvider,
      null,
      React.createElement(
        MessageScroller,
        { id: "thread", className: "thread-extra" },
        React.createElement(
          MessageScrollerViewport,
          { "aria-label": "Thread messages", className: "viewport-extra" },
          React.createElement(
            MessageScrollerContent,
            { className: "content-extra" },
            children,
          ),
        ),
      ),
    ),
  );
}

// @terra-test-id styling.components.ui.message-scroller.provider
test("provider supplies the context required by the scroller composition", () => {
  const markup = renderScroller(
    React.createElement(MessageScrollerItem, { messageId: "m1" }, "Hello"),
  );

  assert.match(markup, /data-slot="message-scroller"/u);
  assert.match(markup, /data-message-id="m1"[\s\S]*>Hello<\/div>/u);
});

// @terra-test-id styling.components.ui.message-scroller.root
test("root adds its slot, base layout, caller class, and forwarded attributes", () => {
  const markup = renderScroller("Hello");

  assert.match(
    markup,
    /<div data-slot="message-scroller" class="relative flex size-full min-h-0 flex-col overflow-hidden thread-extra" id="thread" data-pending-scroll="">/u,
  );
});

// @terra-test-id styling.components.ui.message-scroller.viewport
test("viewport keeps accessible defaults and merges caller attributes and classes", () => {
  const markup = renderScroller("Hello");

  assert.match(
    markup,
    /<div role="region" aria-label="Thread messages" tabindex="0" data-slot="message-scroller-viewport" class="size-full min-h-0 min-w-0 overflow-y-auto overscroll-contain viewport-extra" data-pending-scroll="">/u,
  );
});

// @terra-test-id styling.components.ui.message-scroller.content
test("content supplies its slot, column layout, spacer, and forwarded child content", () => {
  const markup = renderScroller(
    React.createElement("p", { "data-kind": "message" }, "Hello"),
  );

  assert.match(
    markup,
    /<div role="log" aria-relevant="additions" data-slot="message-scroller-content" class="flex h-max min-h-full flex-col content-extra"><p data-kind="message">Hello<\/p><div aria-hidden="true" data-message-scroller-spacer="" hidden=""><\/div><\/div>/u,
  );
});

// @terra-test-id styling.components.ui.message-scroller.item
test("item defaults scroll anchoring off and forwards explicit anchor and item props", () => {
  const defaults = renderScroller(
    React.createElement(
      MessageScrollerItem,
      {
        messageId: "m1",
        className: "item-extra",
        "aria-label": "First message",
      },
      "Hello",
    ),
  );
  const anchored = renderScroller(
    React.createElement(
      MessageScrollerItem,
      { messageId: "m2", scrollAnchor: true },
      "World",
    ),
  );

  assert.match(
    defaults,
    /data-message-id="m1" data-scroll-anchor="false" data-slot="message-scroller-item" class="min-w-0 shrink-0 item-extra" aria-label="First message">Hello<\/div>/u,
  );
  assert.match(
    anchored,
    /data-message-id="m2" data-scroll-anchor="true" data-slot="message-scroller-item" class="min-w-0 shrink-0">World<\/div>/u,
  );
});
