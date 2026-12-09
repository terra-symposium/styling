/**
 * Verifies public message layout wrappers and their forwarded attributes.
 */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import {
  Message,
  MessageContent,
  MessageGroup,
  MessageHeader,
} from "../../src/components/ui/index.js";

// @terra-test-id styling.components.ui.message.group
test("message group renders its slot, children, and caller attributes", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      MessageGroup,
      {
        id: "conversation",
        className: "space-y-4",
        "aria-label": "Conversation",
      },
      "Messages",
    ),
  );

  assert.match(
    markup,
    /^<div data-slot="message-group" class="flex min-w-0 flex-col gap-2 space-y-4" id="conversation" aria-label="Conversation">Messages<\/div>$/u,
  );
});

// @terra-test-id styling.components.ui.message.row
test("message row defaults to start alignment and supports end alignment", () => {
  const start = renderToStaticMarkup(
    React.createElement(Message, { id: "first" }, "Hello"),
  );
  const end = renderToStaticMarkup(
    React.createElement(
      Message,
      { align: "end", className: "message-extra" },
      "Reply",
    ),
  );

  assert.match(
    start,
    /^<div data-slot="message" data-align="start" class="group\/message relative flex w-full min-w-0 gap-2 data-\[align=end\]:flex-row-reverse" id="first">Hello<\/div>$/u,
  );
  assert.match(
    end,
    /^<div data-slot="message" data-align="end" class="group\/message relative flex w-full min-w-0 gap-2 data-\[align=end\]:flex-row-reverse message-extra">Reply<\/div>$/u,
  );
});

// @terra-test-id styling.components.ui.message.content
test("message content forwards classes and data attributes around readable content", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      MessageContent,
      { className: "content-extra", "data-kind": "markdown" },
      React.createElement("p", null, "Body text"),
    ),
  );

  assert.match(
    markup,
    /^<div data-slot="message-content" class="flex w-full min-w-0 flex-col gap-1\.5 break-words content-extra" data-kind="markdown"><p>Body text<\/p><\/div>$/u,
  );
});

// @terra-test-id styling.components.ui.message.header
test("message header provides a compact slot and forwards metadata props", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      MessageHeader,
      { className: "header-extra", "aria-live": "polite" },
      "Ari · 10:30",
    ),
  );

  assert.match(
    markup,
    /^<div data-slot="message-header" class="flex min-w-0 max-w-full items-center px-3 text-xs text-primary-11 header-extra" aria-live="polite">Ari · 10:30<\/div>$/u,
  );
});
