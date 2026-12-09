/**
 * tests/ui/collapsible.test.tsx
 * Covers the shared Collapsible wrappers through their public UI exports.
 */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../src/components/ui/index.js";

// @terra-test-id styling.components.ui.collapsible.root
test("collapsible root adds its slot and forwards root attributes", () => {
  const markup = renderToStaticMarkup(
    <Collapsible id="details" data-scope="course">
      <span>Details</span>
    </Collapsible>,
  );

  assert.match(markup, /data-slot="collapsible"/u);
  assert.match(markup, /id="details"/u);
  assert.match(markup, /data-scope="course"/u);
  assert.match(markup, /Details/u);
});

// @terra-test-id styling.components.ui.collapsible.trigger
test("collapsible trigger exposes its slot, state, and forwarded button props", () => {
  const markup = renderToStaticMarkup(
    <Collapsible>
      <CollapsibleTrigger className="trigger-extra" type="button">
        Show details
      </CollapsibleTrigger>
      <CollapsibleContent>Course details</CollapsibleContent>
    </Collapsible>,
  );

  assert.match(markup, /data-slot="collapsible-trigger"/u);
  assert.match(markup, /data-state="closed"/u);
  assert.match(markup, /aria-expanded="false"/u);
  assert.match(markup, /class="trigger-extra"/u);
  assert.match(markup, /type="button"/u);
  assert.match(markup, /Show details/u);
});

// @terra-test-id styling.components.ui.collapsible.content
test("collapsible content renders when open and retains its region props", () => {
  const markup = renderToStaticMarkup(
    <Collapsible defaultOpen>
      <CollapsibleTrigger>Hide details</CollapsibleTrigger>
      <CollapsibleContent
        id="course-details"
        className="content-extra"
        aria-label="Course details"
      >
        Additional information
      </CollapsibleContent>
    </Collapsible>,
  );

  assert.match(markup, /data-slot="collapsible-content"/u);
  assert.match(markup, /data-state="open"/u);
  assert.match(markup, /id="course-details"/u);
  assert.match(markup, /class="content-extra"/u);
  assert.match(markup, /aria-label="Course details"/u);
  assert.match(markup, /Additional information/u);
});
