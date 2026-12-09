/** Tests public Slider value selection, thumb labels, and primitive wrappers. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import {
  Slider,
  SliderRange,
  SliderThumb,
  SliderTrack,
} from "../../src/components/ui/slider.js";

// @terra-test-id styling.components.ui.slider.values
test("Slider selects controlled, default, and endpoint thumb values", () => {
  const defaults = renderToStaticMarkup(
    React.createElement(Slider, { "aria-label": "Temperature" }),
  );
  assert.match(defaults, /data-slot="slider"/u);
  assert.match(defaults, /aria-label="Minimum Temperature"/u);
  assert.match(defaults, /aria-label="Maximum Temperature"/u);
  assert.equal((defaults.match(/role="slider"/gu) ?? []).length, 2);

  const initial = renderToStaticMarkup(
    React.createElement(Slider, {
      defaultValue: [12, 80],
      min: 0,
      max: 100,
      "aria-label": "Temperature",
    }),
  );
  assert.match(initial, /aria-label="Minimum Temperature"/u);
  assert.match(initial, /aria-label="Maximum Temperature"/u);

  const controlled = renderToStaticMarkup(
    React.createElement(Slider, {
      value: [5],
      min: 0,
      max: 10,
      "aria-label": "Brightness",
      className: "custom-root",
    }),
  );
  assert.match(controlled, /class="[^"]*custom-root/u);
  assert.match(controlled, /aria-label="Brightness"/u);
  assert.equal((controlled.match(/role="slider"/gu) ?? []).length, 1);
  assert.match(controlled, /aria-label="Brightness"/u);
});

// @terra-test-id styling.components.ui.slider.multiple-labels
test("Slider labels each thumb for a multi-value range and forwards labelled-by", () => {
  const markup = renderToStaticMarkup(
    React.createElement(Slider, {
      value: [10, 40, 90],
      "aria-labelledby": "range-title",
    }),
  );
  assert.match(markup, /aria-labelledby="range-title"/u);
  assert.match(markup, /aria-label="Slider value 1 of 3"/u);
  assert.match(markup, /aria-label="Slider value 2 of 3"/u);
  assert.match(markup, /aria-label="Slider value 3 of 3"/u);
  assert.equal((markup.match(/role="slider"/gu) ?? []).length, 3);
});

// @terra-test-id styling.components.ui.slider.parts
test("Slider track, range, and thumb wrappers apply defaults and forward caller props", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      Slider,
      { value: [25], "aria-label": "Custom" },
      React.createElement(
        SliderTrack,
        { className: "custom-track", "data-testid": "track" },
        React.createElement(SliderRange, {
          className: "custom-range",
          "data-testid": "range",
        }),
      ),
      React.createElement(SliderThumb, {
        className: "custom-thumb",
        "data-testid": "thumb",
        "aria-label": "Custom value",
      }),
    ),
  );
  assert.match(markup, /relative grow overflow-hidden[^"]*custom-track/u);
  assert.match(markup, /data-testid="track"/u);
  assert.match(markup, /absolute bg-primary-11[^"]*custom-range/u);
  assert.match(markup, /data-testid="range"/u);
  assert.match(markup, /custom-thumb/u);
  assert.match(markup, /data-testid="thumb"/u);
  assert.match(markup, /aria-label="Custom value"/u);
});
