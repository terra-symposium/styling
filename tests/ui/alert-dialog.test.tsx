/**
 * tests/ui/alert-dialog.test.tsx
 * Covers the alert-dialog wrappers through the public UI package API.
 */

import assert from "node:assert/strict";
import React from "react";
import test from "node:test";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
} from "../../src/components/ui/index.js";

function propsOf(element: React.ReactElement): Record<string, unknown> {
  return element.props as Record<string, unknown>;
}

// @terra-test-id styling.components.ui.alert-dialog.root
test("alert dialog root adds its slot and forwards root props", () => {
  const element = AlertDialog({
    open: true,
    "data-state": "confirming",
    children: <span>Confirm deletion</span>,
  });
  const props = propsOf(element);

  assert.equal(props["data-slot"], "alert-dialog");
  assert.equal(props["data-state"], "confirming");
  assert.equal(props.open, true);
  assert.equal((props.children as React.ReactElement).type, "span");
});

// @terra-test-id styling.components.ui.alert-dialog.portal
// @terra-test-id styling.components.ui.alert-dialog.overlay
// @terra-test-id styling.components.ui.alert-dialog.content
// @terra-test-id styling.components.ui.alert-dialog.header
// @terra-test-id styling.components.ui.alert-dialog.footer
// @terra-test-id styling.components.ui.alert-dialog.title
// @terra-test-id styling.components.ui.alert-dialog.description
test("alert dialog composition renders portal, overlay, sized content, and semantic copy", () => {
  const portal = AlertDialogPortal({
    children: <span>Portal child</span>,
    "data-testid": "portal",
  });
  const portalProps = propsOf(portal);
  assert.equal(portalProps["data-slot"], "alert-dialog-portal");
  assert.equal(portalProps["data-testid"], "portal");

  const overlay = AlertDialogOverlay({
    className: "overlay-extra",
    "data-backdrop": "confirm",
  });
  const overlayProps = propsOf(overlay);
  assert.equal(overlayProps["data-slot"], "alert-dialog-overlay");
  assert.equal(overlayProps["data-backdrop"], "confirm");
  assert.match(String(overlayProps.className), /fixed inset-0/u);
  assert.match(String(overlayProps.className), /overlay-extra/u);

  const content = AlertDialogContent({
    size: "lg",
    className: "content-extra",
    "aria-describedby": "confirm-copy",
    children: "Dialog body",
  });
  const contentProps = propsOf(content);
  assert.equal(content.type, AlertDialogPortal);
  const contentChildren = contentProps.children as React.ReactElement[];
  assert.equal(contentChildren.length, 2);
  const dialogSurface = propsOf(contentChildren[1]!);
  assert.equal(dialogSurface["data-slot"], "alert-dialog-content");
  assert.equal(dialogSurface["data-size"], "lg");
  assert.equal(dialogSurface["aria-describedby"], "confirm-copy");
  assert.match(String(dialogSurface.className), /max-w-lg/u);
  assert.match(String(dialogSurface.className), /content-extra/u);

  const header = propsOf(
    AlertDialogHeader({ className: "header-extra", id: "header" }),
  );
  const footer = propsOf(
    AlertDialogFooter({ className: "footer-extra", id: "footer" }),
  );
  const title = propsOf(
    AlertDialogTitle({
      className: "title-extra",
      id: "confirm-title",
      children: "Delete course?",
    }),
  );
  const description = propsOf(
    AlertDialogDescription({
      className: "description-extra",
      id: "confirm-copy",
      children: "This action cannot be undone.",
    }),
  );
  assert.equal(header["data-slot"], "alert-dialog-header");
  assert.match(String(header.className), /header-extra/u);
  assert.equal(footer["data-slot"], "alert-dialog-footer");
  assert.match(String(footer.className), /footer-extra/u);
  assert.equal(title["data-slot"], "alert-dialog-title");
  assert.equal(title.id, "confirm-title");
  assert.match(String(title.className), /title-extra/u);
  assert.equal(description["data-slot"], "alert-dialog-description");
  assert.equal(description.id, "confirm-copy");
  assert.match(String(description.className), /description-extra/u);
});

// @terra-test-id styling.components.ui.alert-dialog.action
// @terra-test-id styling.components.ui.alert-dialog.cancel
test("alert dialog actions preserve Radix semantics and expose busy copy", () => {
  const action = propsOf(
    AlertDialogAction({
      loading: true,
      loadingText: "Deleting…",
      "data-action": "confirm",
      children: "Delete",
    }),
  );
  assert.equal(action.variant, "primary-saturated");
  assert.equal(action.size, "md");
  assert.equal(action.loading, true);
  const actionChild = action.children as React.ReactElement;
  const actionProps = propsOf(actionChild);
  assert.equal(actionProps["data-slot"], "alert-dialog-action");
  assert.equal(actionProps["data-action"], "confirm");
  assert.equal(actionProps.children, "Deleting…");

  const cancel = propsOf(
    AlertDialogCancel({ "data-action": "cancel", children: "Keep course" }),
  );
  assert.equal(cancel.variant, "gray-outline");
  assert.equal(cancel.size, "md");
  const cancelChild = cancel.children as React.ReactElement;
  const cancelProps = propsOf(cancelChild);
  assert.equal(cancelProps["data-slot"], "alert-dialog-cancel");
  assert.equal(cancelProps["data-action"], "cancel");
  assert.equal(cancelProps.children, "Keep course");
});
