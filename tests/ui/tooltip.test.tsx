/** Tests public Tooltip wrapper states, content presentation, and decorative arrow. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import {
  TextTooltip,
  TooltipContent,
  TooltipProvider,
} from "@terra-symposium/styling/ui";

type ContentRender = (
  props: React.ComponentProps<typeof TooltipContent>,
  ref: React.Ref<HTMLDivElement>,
) => React.ReactElement;
const renderContent = (TooltipContent as unknown as { render: ContentRender })
  .render;

// @terra-test-id styling.components.ui.tooltip.content
// @terra-test-id styling.components.ui.tooltip.arrow
test("TooltipContent applies shared positioning and renders its decorative arrow", () => {
  const ref = React.createRef<HTMLDivElement>();
  const portal = renderContent(
    {
      children: "More information",
      "data-testid": "tooltip-content",
      size: "lg",
      className: "custom-tooltip",
    },
    ref,
  );
  const content = portal.props.children as React.ReactElement<
    Record<string, unknown>
  >;
  const children = React.Children.toArray(content.props.children);
  const arrowWrapper = children.find(
    (child) => React.isValidElement(child) && child.type !== "string",
  ) as React.ReactElement<Record<string, unknown>>;

  assert.equal(content.props.sideOffset, -8);
  assert.equal(content.props.collisionPadding, 8);
  assert.equal(content.props.ref, ref);
  assert.equal(content.props["data-testid"], "tooltip-content");
  assert.match(String(content.props.className), /text-base/u);
  assert.match(String(content.props.className), /px-3 py-1\.5/u);
  assert.match(String(content.props.className), /custom-tooltip/u);
  assert.ok(children.some((child) => child === "More information"));
  assert.ok(React.isValidElement(arrowWrapper));
  assert.equal(arrowWrapper.props.asChild, true);
  assert.match(
    String(arrowWrapper.props.className),
    /fill-white stroke-gray-6 dark:fill-black/u,
  );

  const arrow = arrowWrapper.props.children as React.ReactElement<
    Record<string, unknown>
  >;
  const Arrow = arrow.type as React.ComponentType<
    React.SVGProps<SVGSVGElement>
  >;
  const markup = renderToStaticMarkup(React.createElement(Arrow, arrow.props));
  assert.match(
    markup,
    /^<svg[^>]*width="15"[^>]*height="15"[^>]*viewBox="0 0 15 15"[^>]*aria-hidden="true"/u,
  );
  assert.match(markup, /<mask id="stroke-mask">/u);
  assert.match(markup, /<path/u);
});

// @terra-test-id styling.components.ui.tooltip.text
test("TextTooltip returns its child when empty and configures an accessible trigger when populated", () => {
  const child = React.createElement(
    "button",
    { className: "button-class", type: "button" },
    "Save",
  );
  assert.equal(TextTooltip({ content: "", children: child }), child);

  const tooltip = TextTooltip({
    "aria-label": "Save help",
    className: "tooltip-trigger",
    content: "Save your changes",
    delayDuration: 250,
    side: "bottom",
    align: "end",
    size: "xl",
    children: child,
  }) as React.ReactElement<Record<string, unknown>>;
  assert.equal(tooltip.props.delayDuration, 250);
  const [trigger, content] = React.Children.toArray(
    tooltip.props.children,
  ) as React.ReactElement<Record<string, unknown>>[];
  assert.equal(trigger.props.asChild, true);
  const clonedButton = trigger.props.children as React.ReactElement<
    Record<string, unknown>
  >;
  assert.equal(clonedButton.props["aria-label"], "Save help");
  assert.match(
    String(clonedButton.props.className),
    /rounded tooltip-trigger button-class/u,
  );
  assert.equal(content.props.side, "bottom");
  assert.equal(content.props.align, "end");
  assert.equal(content.props.size, "xl");
  assert.equal(content.props.children, "Save your changes");

  const textOnly = TextTooltip({
    content: "Explain this",
    children: "More details",
    title: "Help",
  });
  const markup = renderToStaticMarkup(
    React.createElement(TooltipProvider, null, textOnly),
  );
  assert.match(markup, /title="Help"/u);
  assert.match(markup, />More details<\/span>/u);
});
