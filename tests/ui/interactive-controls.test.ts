/**
 * tests/ui/interactive-controls.test.ts
 */
/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Progress,
  Spinner,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../src/components/ui/index.js";

// TEST RUNNER
import test from "node:test";

/*//////////////////////////////////////////////////
TESTS
//////////////////////////////////////////////////*/

test.describe("shared interactive component contracts", () => {
  // @terra-test-id styling.components.ui.tabs.render
  test("Tabs render the selected panel and forward the accessible list name", () => {
    const markup = renderToStaticMarkup(
      React.createElement(
        Tabs,
        { defaultValue: "overview" },
        React.createElement(
          TabsList,
          { "aria-label": "Course sections", variant: "line" },
          React.createElement(
            TabsTrigger,
            { value: "overview", className: "trigger-extra" },
            "Overview",
          ),
        ),
        React.createElement(
          TabsContent,
          { value: "overview", className: "panel-extra" },
          "Course overview",
        ),
      ),
    );

    assert.match(markup, /role="tablist"/u);
    assert.match(markup, /aria-label="Course sections"/u);
    assert.match(markup, /data-variant="line"/u);
    assert.match(markup, /class="[^"]*border-b[^"]*"/u);
    assert.match(markup, /role="tab"[^>]*aria-selected="true"/u);
    assert.match(
      markup,
      /data-slot="tabs-trigger"[^>]*class="[^"]*trigger-extra/u,
    );
    assert.match(markup, /role="tabpanel"[^>]*>Course overview/u);
    assert.match(
      markup,
      /data-slot="tabs-content"[^>]*class="[^"]*panel-extra/u,
    );
  });

  // @terra-test-id styling.components.ui.accordion.relationships
  test("Accordion renders the open panel with its trigger association", () => {
    const markup = renderToStaticMarkup(
      React.createElement(
        Accordion,
        { type: "single", defaultValue: "details" },
        React.createElement(
          AccordionItem,
          { value: "details" },
          React.createElement(AccordionTrigger, null, "Details"),
          React.createElement(AccordionContent, null, "Course details"),
        ),
      ),
    );
    const trigger = markup.match(
      /<button[^>]*aria-expanded="true"[^>]*>/u,
    )?.[0];
    const panel = markup.match(/<div[^>]*role="region"[^>]*>/u)?.[0];

    assert.ok(trigger, "the open accordion trigger exposes its expanded state");
    assert.ok(panel, "the accordion content exposes its region role");
    assert.match(trigger, /aria-controls=/u);
    assert.match(panel, /aria-labelledby=/u);
    assert.match(markup, /Course details/u);
  });

  // @terra-test-id styling.components.ui.spinner.render
  test("Spinner exposes an accessible loading status and forwards SVG attributes", () => {
    const markup = renderToStaticMarkup(
      React.createElement(Spinner, {
        className: "text-primary-9",
        "data-testid": "saving-indicator",
        title: "Saving profile",
      }),
    );
    const icon = markup.match(/<svg[^>]*>/u)?.[0];

    assert.ok(icon, "the loading indicator renders an accessible SVG icon");
    assert.match(icon, /role="img"/u);
    assert.match(icon, /aria-label="Loading"/u);
    assert.match(icon, /data-testid="saving-indicator"/u);
    assert.match(icon, /title="Saving profile"/u);
    assert.match(
      icon,
      /class="[^"]*size-4[^"]*animate-spin[^"]*text-primary-9/u,
    );
  });

  // @terra-test-id styling.components.ui.progress.render
  test("Progress exposes named determinate and indeterminate states", () => {
    const determinate = renderToStaticMarkup(
      React.createElement(Progress, { value: 37.5, className: "max-w-md" }),
    );
    const determinateRoot = determinate.match(
      /<div[^>]*data-slot="progress"[^>]*>/u,
    )?.[0];
    const indicator = determinate.match(
      /<div[^>]*data-slot="progress-indicator"[^>]*>/u,
    )?.[0];

    assert.ok(determinateRoot);
    assert.match(determinateRoot, /role="progressbar"/u);
    assert.match(determinateRoot, /aria-label="Progress"/u);
    assert.match(determinateRoot, /aria-valuenow="37\.5"/u);
    assert.match(determinateRoot, /aria-valuemin="0"/u);
    assert.match(determinateRoot, /aria-valuemax="100"/u);
    assert.match(determinateRoot, /max-w-md/u);
    assert.ok(indicator);
    assert.match(indicator, /translateX\(-62\.5%\)/u);

    const normalized = renderToStaticMarkup(
      React.createElement(Progress, {
        value: Number.POSITIVE_INFINITY,
        "aria-labelledby": "upload-label",
      }),
    );
    const normalizedRoot = normalized.match(
      /<div[^>]*data-slot="progress"[^>]*>/u,
    )?.[0];
    assert.ok(normalizedRoot);
    assert.match(normalizedRoot, /aria-valuenow="0"/u);
    assert.match(normalizedRoot, /aria-labelledby="upload-label"/u);
    assert.doesNotMatch(normalizedRoot, /aria-label=/u);
  });
});
