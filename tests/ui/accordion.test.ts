/**
 * tests/ui/accordion.test.ts
 * Covers Accordion size context and per-part overrides through the public UI API.
 */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../src/components/ui/index.js";

const variants = [
  {
    name: "default",
    item: "[&>*]:my-2",
    trigger: "py-2 text-lg font-bold",
    content: "pb-4",
  },
  {
    name: "sm",
    item: "[&>*]:my-1.5",
    trigger: "py-1.5 text-base font-semibold",
    content: "w-full min-w-0 pb-2 pt-0",
  },
  {
    name: "xs",
    item: "[&>*]:my-1",
    trigger: "py-1 text-sm font-semibold",
    content: "pb-1",
  },
] as const;

function renderAccordion(
  options: {
    rootVariant?: "default" | "sm" | "xs";
    itemVariant?: "default" | "sm" | "xs";
    triggerVariant?: "default" | "sm" | "xs";
    contentVariant?: "default" | "sm" | "xs";
  } = {},
): string {
  return renderToStaticMarkup(
    React.createElement(
      Accordion,
      {
        type: "single",
        defaultValue: "details",
        variant: options.rootVariant,
        className: "accordion-root",
      },
      React.createElement(
        AccordionItem,
        {
          value: "details",
          variant: options.itemVariant,
          className: "item-extra",
        },
        React.createElement(
          AccordionTrigger,
          { variant: options.triggerVariant, className: "trigger-extra" },
          "Details",
        ),
        React.createElement(
          AccordionContent,
          { variant: options.contentVariant, className: "content-extra" },
          "Course details",
        ),
      ),
    ),
  );
}

function classAfter(markup: string, anchor: string): string {
  const anchorIndex = markup.indexOf(anchor);
  const classStart = markup.indexOf('class="', anchorIndex);
  const valueStart = classStart + 'class="'.length;
  return markup.slice(valueStart, markup.indexOf('"', valueStart));
}

function classBefore(markup: string, anchor: string): string {
  const anchorIndex = markup.indexOf(anchor);
  const classStart = markup.lastIndexOf('class="', anchorIndex);
  const valueStart = classStart + 'class="'.length;
  return markup.slice(valueStart, markup.indexOf('"', valueStart));
}

// @terra-test-id styling.components.ui.accordion.root-variants
test("accordion root variant supplies item, trigger, and content classes", () => {
  for (const variant of variants) {
    const markup = renderAccordion({ rootVariant: variant.name })
      .replaceAll("&amp;", "&")
      .replaceAll("&gt;", ">");
    const item = classBefore(markup, "item-extra");
    const trigger = classAfter(markup, 'aria-expanded="true"');
    const content = classBefore(markup, "content-extra");

    assert.ok(item, `${variant.name} item renders`);
    assert.ok(
      item.includes(variant.item),
      `${variant.name} item spacing is applied`,
    );
    assert.match(item, /item-extra/u);
    assert.ok(trigger, `${variant.name} trigger renders`);
    assert.ok(
      trigger.includes(variant.trigger),
      `${variant.name} trigger spacing is applied: ${trigger}`,
    );
    assert.match(markup, /class="flex w-full min-w-0 trigger-extra"/u);
    assert.ok(content, `${variant.name} content renders`);
    assert.ok(
      content.includes(variant.content),
      `${variant.name} content spacing is applied`,
    );
    assert.match(content, /content-extra/u);
    assert.match(markup, /class="w-full min-w-0 accordion-root"/u);
    assert.match(markup, /Course details/u);
  }
});

// @terra-test-id styling.components.ui.accordion.part-overrides
test("accordion parts can override the parent size independently", () => {
  const markup = renderAccordion({
    rootVariant: "default",
    itemVariant: "xs",
    triggerVariant: "sm",
    contentVariant: "xs",
  })
    .replaceAll("&amp;", "&")
    .replaceAll("&gt;", ">");
  const item = classBefore(markup, "item-extra");
  const trigger = classAfter(markup, 'aria-expanded="true"');
  const contentInner = classBefore(markup, "content-extra");

  assert.ok(item);
  assert.ok(item.includes("[&>*]:my-1"));
  assert.ok(!item.includes("[&>*]:my-2"));
  assert.ok(trigger);
  assert.ok(trigger.includes("py-1.5 text-base font-semibold"));
  assert.ok(!trigger.includes("py-2 text-lg font-bold"));
  assert.ok(contentInner);
  assert.ok(contentInner.includes("pb-1"));
  assert.ok(!contentInner.includes("pb-4"));
});
