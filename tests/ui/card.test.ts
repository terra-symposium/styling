/** Tests public Card composition, polymorphism, disclosure, and semantic parts. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardHeading,
  CardMeta,
  CardQuote,
  CardSummary,
  CardText,
  CardTitle,
} from "@terra-symposium/styling/ui";

// @terra-test-id styling.components.ui.card.root
test("Card becomes a noninteractive link when disabled and forwards its destination", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      Card,
      {
        href: "/sessions/terra",
        disabled: true,
        size: "sm",
        className: "custom-card",
        "data-testid": "session-card",
      },
      "Terra session",
    ),
  );
  assert.match(
    markup.replaceAll("&gt;", ">"),
    /^<a data-slot="card" data-variant="primary-tonal" data-size="sm" class="[^"]*custom-card" href="\/sessions\/terra" data-testid="session-card">Terra session<\/a>$/u,
  );
  assert.doesNotMatch(markup, /data-interactive="true"/u);

  const plain = renderToStaticMarkup(
    React.createElement(Card, { "data-testid": "plain-card" }, "Plain card"),
  );
  assert.match(
    plain,
    /^<div data-slot="card" data-variant="primary-tonal" data-size="md" class="[^"]*" data-testid="plain-card">Plain card<\/div>$/u,
  );

  const slotted = renderToStaticMarkup(
    React.createElement(
      Card,
      { asChild: true },
      React.createElement("a", { href: "/detail" }, "Nested link"),
    ),
  );
  assert.match(
    slotted,
    /^<a href="\/detail" data-slot="card" data-variant="primary-tonal" data-interactive="true" data-size="md" class="[^"]*">Nested link<\/a>$/u,
  );
  assert.throws(
    () =>
      renderToStaticMarkup(
        React.createElement(Card, { collapsible: true }, "Missing summary"),
      ),
    /requires CardSummary/u,
  );
});

// @terra-test-id styling.components.ui.card.summary
test("CardSummary configures the collapsible trigger and its expanded content", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      Card,
      { collapsible: true, open: true, size: "sm" },
      React.createElement(
        CardSummary,
        { variant: "section", "aria-label": "Toggle details" },
        "Session details",
      ),
      React.createElement(CardContent, null, "Starts at 10:00"),
    ),
  );
  assert.match(
    markup,
    /data-slot="card-collapsible" data-disclosure-variant="card"/u,
  );
  assert.match(markup, /aria-label="Toggle details"[^>]*aria-expanded="true"/u);
  assert.match(markup, />Session details<\/span>/u);
  assert.match(
    markup,
    /data-slot="card-content-collapse"[^>]*>.*data-slot="card-content"[^>]*>Starts at 10:00/su,
  );
});

// @terra-test-id styling.components.ui.card.header
test("CardHeader aligns its action and forwards section attributes", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      Card,
      { size: "lg" },
      React.createElement(
        CardHeader,
        {
          variant: "section",
          topRight: React.createElement("button", null, "Edit"),
          "data-testid": "card-header",
        },
        "Overview",
      ),
    ),
  );
  assert.match(
    markup,
    /data-slot="card-header"[^>]*data-testid="card-header"/u,
  );
  assert.match(
    markup,
    /border-primary-4 border-b p-8 pt-6/u,
  );
  assert.match(markup, /grid-cols-\[minmax\(0,1fr\)_auto\]/u);
  assert.doesNotMatch(markup, /data-slot="card-header"[^>]*flex-row/u);
  assert.match(markup, />Overview<\/div><button>Edit<\/button><\/div>/u);
});

test("CardHeader keeps CardAction in the trailing grid column", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      CardHeader,
      null,
      React.createElement("p", { className: "eyebrow" }, "Now"),
      React.createElement(CardTitle, null, "Pipeline"),
      React.createElement(CardDescription, null, "Pipeline description"),
      React.createElement(
        CardAction,
        null,
        React.createElement("span", null, "0 opportunities"),
      ),
    ),
  );
  assert.match(
    markup,
    /data-slot="card-header"[^>]*grid-cols-\[minmax\(0,1fr\)_auto\]/u,
  );
  assert.match(markup, /data-slot="card-action"[^>]*col-start-2 row-span-2 row-start-1 self-start justify-self-end/u);
  assert.doesNotMatch(markup, /data-slot="card-header"[^>]*flex/u);
});

// @terra-test-id styling.components.ui.card.title
test("CardTitle renders a named heading with forwarded attributes", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      Card,
      null,
      React.createElement(
        CardTitle,
        { id: "session-title", "aria-level": 2 },
        "Session",
      ),
    ),
  );
  assert.match(
    markup,
    /<h3 data-slot="card-title"[^>]*id="session-title" aria-level="2">Session<\/h3>/u,
  );
});

// @terra-test-id styling.components.ui.card.heading
test("CardHeading uses the requested heading tag", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      CardHeading,
      { as: "h2", id: "section-title" },
      "Schedule",
    ),
  );
  assert.match(
    markup,
    /^<h2 class="[^"]*" id="section-title">Schedule<\/h2>$/u,
  );
});

// @terra-test-id styling.components.ui.card.description
test("CardDescription preserves its paragraph semantics and custom class", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      CardDescription,
      { className: "muted-copy", "data-testid": "card-description" },
      "A weekly session",
    ),
  );
  assert.match(
    markup,
    /^<p data-slot="card-description" class="[^"]*muted-copy" data-testid="card-description">A weekly session<\/p>$/u,
  );
});

// @terra-test-id styling.components.ui.card.action
test("CardAction exposes its action slot and caller attributes", () => {
  const markup = renderToStaticMarkup(
    React.createElement(CardAction, {
      className: "custom-action",
      "aria-label": "Edit session",
    }),
  );
  assert.match(
    markup,
    /^<div data-slot="card-action" class="[^"]*custom-action" aria-label="Edit session"><\/div>$/u,
  );
});

// @terra-test-id styling.components.ui.card.text
test("CardText supports a div tag and keeps the selected card size style", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      Card,
      { size: "xs" },
      React.createElement(
        CardText,
        { as: "div", "data-testid": "body-copy" },
        "Compact copy",
      ),
    ),
  );
  assert.match(
    markup,
    /<div class="text-xs leading-snug" data-testid="body-copy">Compact copy<\/div>/u,
  );
});

// @terra-test-id styling.components.ui.card.quote
test("CardQuote retains blockquote semantics and inherited typography", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      Card,
      { size: "md" },
      React.createElement(
        CardQuote,
        { cite: "https://example.test/source" },
        "A useful claim",
      ),
    ),
  );
  assert.match(
    markup,
    /<blockquote class="[^"]*text-base\/snug" cite="https:\/\/example\.test\/source">A useful claim<\/blockquote>/u,
  );
});

// @terra-test-id styling.components.ui.card.meta
test("CardMeta selects an attribution tag and forwards its citation", () => {
  const markup = renderToStaticMarkup(
    React.createElement(CardMeta, { as: "cite", title: "Presenter" }, "Kai"),
  );
  assert.match(
    markup,
    /^<cite class="whitespace-nowrap text-xs" title="Presenter">Kai<\/cite>$/u,
  );
});

// @terra-test-id styling.components.ui.card.content
test("CardContent inherits card spacing and renders its content slot", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      Card,
      { size: "sm" },
      React.createElement(
        CardContent,
        { "data-testid": "main-content" },
        "Details",
      ),
    ),
  );
  assert.match(
    markup,
    /<div data-slot="card-content"[^>]*p-3 pt-2[^>]*data-testid="main-content">Details<\/div>/u,
  );
});

// @terra-test-id styling.components.ui.card.footer
test("CardFooter inherits card padding and preserves action content", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      Card,
      { size: "xl" },
      React.createElement(CardFooter, { "data-testid": "card-footer" }, "Save"),
    ),
  );
  assert.match(
    markup,
    /<div data-slot="card-footer"[^>]*p-10 pt-8[^>]*data-testid="card-footer">Save<\/div>/u,
  );
});
