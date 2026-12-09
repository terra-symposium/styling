/** Render the shared empty-state surfaces through their owning source module. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import { Empty, EmptyState } from "../../src/components/ui/empty.js";

// @terra-test-id styling.components.ui.empty.render
// @terra-test-id styling.components.ui.empty-state.render
test("Empty and EmptyState render their content, variants, upload affordance, and action", () => {
  const staticMarkup = renderToStaticMarkup(
    <Empty variant="preview" title="No files" description="Choose a source.">
      <button type="button">Add a source</button>
    </Empty>,
  );
  const uploadMarkup = renderToStaticMarkup(
    <Empty
      title="Upload"
      loading="Uploading"
      uploadDisabled
      onUpload={() => undefined}
      accept="image/*"
      uploadLabel="Add an image"
    />,
  );
  const panelMarkup = renderToStaticMarkup(
    <EmptyState
      title="No records"
      description="Create one to get started."
      action={<button type="button">Create</button>}
      className="custom-panel"
    />,
  );

  assert.match(staticMarkup, /No files/u);
  assert.match(staticMarkup, /Choose a source\./u);
  assert.match(staticMarkup, /border-dashed/u);
  assert.match(staticMarkup, />Add a source<\/button>/u);
  assert.match(uploadMarkup, /aria-disabled="true"/u);
  assert.match(uploadMarkup, /aria-label="Add an image"/u);
  assert.match(uploadMarkup, /accept="image\/\*"/u);
  assert.match(uploadMarkup, /disabled=""/u);
  assert.match(uploadMarkup, /Uploading/u);
  assert.match(panelMarkup, /No records/u);
  assert.match(panelMarkup, /Create/u);
  assert.match(panelMarkup, /custom-panel/u);
});
