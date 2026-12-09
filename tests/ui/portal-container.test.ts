/** Tests scoped portal target lookup and forwarding through the public UI API. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import {
  createTerraPortal,
  PortalContainerProvider,
  usePortalContainer,
} from "@terra-symposium/styling/ui";

function ContainerProbe(): React.JSX.Element {
  const container = usePortalContainer();
  return React.createElement("output", {
    "data-container": container?.id ?? "none",
  });
}

// @terra-test-id styling.components.ui.portal-container.hook
// @terra-test-id styling.components.ui.portal-container.provider
test("portal target lookup is empty outside the provider and follows its current container", () => {
  const outside = renderToStaticMarkup(React.createElement(ContainerProbe));
  const target = { id: "dialog-root" } as HTMLElement;
  const inside = renderToStaticMarkup(
    React.createElement(
      PortalContainerProvider,
      { container: target },
      React.createElement(ContainerProbe),
    ),
  );
  const pending = renderToStaticMarkup(
    React.createElement(
      PortalContainerProvider,
      { container: null },
      React.createElement(ContainerProbe),
    ),
  );

  assert.equal(outside, '<output data-container="none"></output>');
  assert.equal(inside, '<output data-container="dialog-root"></output>');
  assert.equal(pending, '<output data-container="none"></output>');
});

// @terra-test-id styling.components.ui.portal-container.portal
test("created portal uses the nearest target by default and preserves an explicit target override", () => {
  function PortalProbe({
    container,
    children,
  }: {
    container?: Element | DocumentFragment | null;
    children?: React.ReactNode;
  }): React.JSX.Element {
    const target = container as HTMLElement | null | undefined;
    return React.createElement(
      "section",
      { "data-portal-target": target?.id ?? "none" },
      children,
    );
  }

  const ScopedPortal = createTerraPortal(PortalProbe);
  const defaultTarget = { id: "dialog-root" } as HTMLElement;
  const explicitTarget = { id: "popover-root" } as HTMLElement;
  const defaultMarkup = renderToStaticMarkup(
    React.createElement(
      PortalContainerProvider,
      { container: defaultTarget },
      React.createElement(ScopedPortal, null, "dialog"),
    ),
  );
  const explicitMarkup = renderToStaticMarkup(
    React.createElement(
      PortalContainerProvider,
      { container: defaultTarget },
      React.createElement(
        ScopedPortal,
        { container: explicitTarget },
        "popover",
      ),
    ),
  );

  assert.equal(
    defaultMarkup,
    '<section data-portal-target="dialog-root">dialog</section>',
  );
  assert.equal(
    explicitMarkup,
    '<section data-portal-target="popover-root">popover</section>',
  );
});
