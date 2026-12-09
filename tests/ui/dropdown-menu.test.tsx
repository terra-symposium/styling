/**
 * tests/ui/dropdown-menu.test.tsx
 * Covers dropdown menu wrapper rendering and user-facing variant branches.
 */

import assert from "node:assert/strict";
import React from "react";
import { it } from "node:test";
import {
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "../../src/components/ui/index.js";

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

// @terra-test-id styling.components.ui.dropdown-menu.sub-trigger
// @terra-test-id styling.components.ui.dropdown-menu.sub-content
// @terra-test-id styling.components.ui.dropdown-menu.content
it("sets submenu and panel positioning defaults while forwarding overrides", () => {
  const trigger = renderForwarded(DropdownMenuSubTrigger, {
    inset: true,
    className: "trigger-extra",
    children: "More",
    "data-testid": "submenu",
  });
  assert.equal(trigger.props["data-testid"], "submenu");
  assert.match(String(trigger.props.className), /pl-8/u);
  assert.match(String(trigger.props.className), /trigger-extra/u);
  assert.equal(React.Children.toArray(trigger.props.children).length, 2);
  const [label, chevron] = React.Children.toArray(
    trigger.props.children,
  ) as React.ReactElement[];
  assert.equal(label, "More");
  assert.equal(chevron.props["aria-hidden"], "true");

  const subContent = renderForwarded(DropdownMenuSubContent, {
    className: "sub-extra",
    sideOffset: 6,
    children: "Nested",
  });
  assert.equal(subContent.props.sideOffset, 6);
  assert.match(String(subContent.props.className), /overflow-hidden/u);
  assert.match(String(subContent.props.className), /sub-extra/u);

  const portal = renderForwarded(DropdownMenuContent, {
    className: "panel-extra",
    collisionPadding: 12,
    sideOffset: 9,
    children: "Actions",
  });
  const content = propsOf(portal).children as React.ReactElement;
  assert.equal(content.props.collisionPadding, 12);
  assert.equal(content.props.sideOffset, 9);
  assert.match(String(content.props.className), /overflow-y-auto/u);
  assert.match(String(content.props.className), /panel-extra/u);
  const defaults = renderForwarded(DropdownMenuContent, {
    children: "Default positioning",
  });
  const defaultContent = propsOf(defaults).children as React.ReactElement;
  assert.equal(defaultContent.props.collisionPadding, 8);
  assert.equal(defaultContent.props.sideOffset, 4);
});

// @terra-test-id styling.components.ui.dropdown-menu.item
// @terra-test-id styling.components.ui.dropdown-menu.checkbox-item
// @terra-test-id styling.components.ui.dropdown-menu.radio-item
it("applies item intent/inset branches and preserves selected checkbox and radio inputs", () => {
  const item = renderForwarded(DropdownMenuItem, {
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
  const variantWins = renderForwarded(DropdownMenuItem, {
    intent: "primary",
    variant: "destructive",
    children: "Remove",
  });
  assert.match(String(variantWins.props.className), /text-red-600/u);

  const checkbox = renderForwarded(DropdownMenuCheckboxItem, {
    checked: true,
    className: "check-extra",
    children: "Pinned",
  });
  assert.equal(checkbox.props.checked, true);
  assert.match(String(checkbox.props.className), /pl-8 pr-2/u);
  assert.match(String(checkbox.props.className), /check-extra/u);
  const checkboxChildren = React.Children.toArray(
    checkbox.props.children,
  ) as React.ReactElement[];
  assert.equal(checkboxChildren.length, 2);
  assert.equal((checkboxChildren[0] as React.ReactElement).type, "span");
  const checkIndicator = (checkboxChildren[0] as React.ReactElement).props
    .children as React.ReactElement;
  assert.ok(React.isValidElement(checkIndicator));
  const checkIcon = checkIndicator.props.children as React.ReactElement;
  assert.equal(checkIcon.props["aria-hidden"], "true");
  assert.match(String(checkIcon.props.className), /size-4/u);
  assert.equal(checkboxChildren[1] as React.ReactElement, "Pinned");

  const radio = renderForwarded(DropdownMenuRadioItem, {
    value: "compact",
    className: "radio-extra",
    children: "Compact",
  });
  assert.equal(radio.props.value, "compact");
  assert.match(String(radio.props.className), /pl-8 pr-2/u);
  assert.match(String(radio.props.className), /radio-extra/u);
  const radioChildren = React.Children.toArray(
    radio.props.children,
  ) as React.ReactElement[];
  assert.equal(radioChildren.length, 2);
  assert.equal(radioChildren[1] as React.ReactElement, "Compact");
});

// @terra-test-id styling.components.ui.dropdown-menu.label
// @terra-test-id styling.components.ui.dropdown-menu.separator
// @terra-test-id styling.components.ui.dropdown-menu.shortcut
it("renders inset section labels, semantic separators, and native shortcut text", () => {
  const label = renderForwarded(DropdownMenuLabel, {
    inset: true,
    id: "section",
    className: "label-extra",
    children: "Section",
  });
  assert.equal(label.props.id, "section");
  assert.equal(label.props.children, "Section");
  assert.match(String(label.props.className), /pl-8/u);
  assert.match(String(label.props.className), /label-extra/u);

  const separator = renderForwarded(DropdownMenuSeparator, {
    orientation: "vertical",
    className: "separator-extra",
    "data-scope": "settings",
  });
  assert.equal(separator.props["data-slot"], "dropdown-menu-separator");
  assert.equal(separator.props.orientation, "vertical");
  assert.equal(separator.props["data-scope"], "settings");
  assert.match(String(separator.props.className), /h-px/u);
  assert.match(String(separator.props.className), /separator-extra/u);

  const shortcut = DropdownMenuShortcut({
    "aria-label": "Command S",
    className: "shortcut-extra",
    children: "⌘ S",
  });
  assert.equal(shortcut.props["aria-label"], "Command S");
  assert.equal(shortcut.props.children, "⌘ S");
  assert.match(String(shortcut.props.className), /ml-auto/u);
  assert.match(String(shortcut.props.className), /shortcut-extra/u);
});
