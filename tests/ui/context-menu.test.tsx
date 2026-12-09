/**
 * tests/ui/context-menu.test.tsx
 * Covers context-menu wrapper output and forwarded component contracts.
 */

import assert from "node:assert/strict";
import React from "react";
import { it } from "node:test";
import {
  CtxMenuCheckboxItem as ContextMenuCheckboxItem,
  CtxMenuContent as ContextMenuContent,
  CtxMenuItem as ContextMenuItem,
  CtxMenuLabel as ContextMenuLabel,
  CtxMenuRadioItem as ContextMenuRadioItem,
  CtxMenuSeparator as ContextMenuSeparator,
  CtxMenuShortcut as ContextMenuShortcut,
  CtxMenuSubContent as ContextMenuSubContent,
  CtxMenuSubTrigger as ContextMenuSubTrigger,
} from "../../src/components/ui/context-menu.js";

type Props = Record<string, unknown>;
type ForwardRenderer = {
  render: (
    props: Props,
    ref: React.ForwardedRef<unknown>,
  ) => React.ReactElement;
};

function propsOf(element: React.ReactElement): Props {
  return element.props as Props;
}

function renderForwarded(component: unknown, props: Props): React.ReactElement {
  return (component as ForwardRenderer).render(props, null);
}

// @terra-test-id styling.components.ui.context-menu.sub-trigger
// @terra-test-id styling.components.ui.context-menu.sub-content
// @terra-test-id styling.components.ui.context-menu.content
it("renders submenu and content panels with positioning, portal, and caller props", () => {
  const trigger = renderForwarded(ContextMenuSubTrigger, {
    inset: true,
    className: "trigger-extra",
    children: "More",
    "data-testid": "submenu",
  });
  assert.equal(trigger.props["data-testid"], "submenu");
  assert.match(String(trigger.props.className), /pl-8/u);
  assert.match(String(trigger.props.className), /trigger-extra/u);
  assert.equal(React.Children.toArray(trigger.props.children).length, 2);

  const subContent = renderForwarded(ContextMenuSubContent, {
    className: "sub-extra",
    sideOffset: 4,
    children: "Nested",
  });
  assert.equal(subContent.props.sideOffset, 4);
  assert.match(String(subContent.props.className), /overflow-hidden/u);
  assert.match(String(subContent.props.className), /sub-extra/u);

  const portal = renderForwarded(ContextMenuContent, {
    className: "content-extra",
    collisionPadding: 12,
    children: "Actions",
  });
  const content = propsOf(portal).children as React.ReactElement;
  assert.equal(content.props.collisionPadding, 12);
  assert.match(String(content.props.className), /overflow-y-auto/u);
  assert.match(String(content.props.className), /content-extra/u);

  const defaultPadding = renderForwarded(ContextMenuContent, {
    children: "Defaults",
  });
  assert.equal(
    propsOf(propsOf(defaultPadding).children as React.ReactElement)
      .collisionPadding,
    8,
  );
});

// @terra-test-id styling.components.ui.context-menu.item
// @terra-test-id styling.components.ui.context-menu.checkbox-item
// @terra-test-id styling.components.ui.context-menu.radio-item
it("preserves menu item intent, checked values, indicators, and inset layout", () => {
  const item = renderForwarded(ContextMenuItem, {
    variant: "destructive",
    inset: true,
    className: "item-extra",
    disabled: true,
    children: "Delete",
  });
  assert.equal(item.props.disabled, true);
  assert.equal(item.props.children, "Delete");
  assert.match(String(item.props.className), /pl-8/u);
  assert.match(String(item.props.className), /item-extra/u);
  assert.match(String(item.props.className), /text-red-600/u);

  const checkbox = renderForwarded(ContextMenuCheckboxItem, {
    checked: true,
    className: "check-extra",
    children: "Pinned",
  });
  assert.equal(checkbox.props.checked, true);
  assert.match(String(checkbox.props.className), /pl-8 pr-2/u);
  assert.match(String(checkbox.props.className), /check-extra/u);
  assert.equal(React.Children.toArray(checkbox.props.children).length, 2);

  const radio = renderForwarded(ContextMenuRadioItem, {
    value: "compact",
    className: "radio-extra",
    children: "Compact",
  });
  assert.equal(radio.props.value, "compact");
  assert.match(String(radio.props.className), /pl-8 pr-2/u);
  assert.match(String(radio.props.className), /radio-extra/u);
  assert.equal(React.Children.toArray(radio.props.children).length, 2);
});

// @terra-test-id styling.components.ui.context-menu.label
// @terra-test-id styling.components.ui.context-menu.separator
// @terra-test-id styling.components.ui.context-menu.shortcut
it("renders inset labels, separators, and shortcut text with native attributes", () => {
  const label = renderForwarded(ContextMenuLabel, {
    inset: true,
    id: "section",
    className: "label-extra",
    children: "Section",
  });
  assert.equal(label.props.id, "section");
  assert.equal(label.props.children, "Section");
  assert.match(String(label.props.className), /pl-8/u);
  assert.match(String(label.props.className), /label-extra/u);

  const separator = renderForwarded(ContextMenuSeparator, {
    decorative: false,
    orientation: "vertical",
    className: "separator-extra",
  });
  assert.equal(separator.props.decorative, false);
  assert.equal(separator.props.orientation, "vertical");
  assert.match(String(separator.props.className), /h-px/u);
  assert.match(String(separator.props.className), /separator-extra/u);

  const shortcut = ContextMenuShortcut({
    "aria-label": "Command S",
    className: "shortcut-extra",
    children: "⌘ S",
  });
  assert.equal(shortcut.props["aria-label"], "Command S");
  assert.equal(shortcut.props.children, "⌘ S");
  assert.match(String(shortcut.props.className), /ml-auto/u);
  assert.match(String(shortcut.props.className), /shortcut-extra/u);
});
