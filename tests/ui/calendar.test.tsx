/** Tests the public Calendar composition and its DayPicker render adapters. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import { Calendar } from "@terra-symposium/styling/ui";

// @terra-test-id styling.components.ui.calendar.render
// @terra-test-id styling.components.ui.calendar.month-dropdown
// @terra-test-id styling.components.ui.calendar.root
// @terra-test-id styling.components.ui.calendar.chevron
// @terra-test-id styling.components.ui.calendar.week-number
// @terra-test-id styling.components.ui.calendar.nav-classes
// @terra-test-id styling.components.ui.calendar.day-button
// @terra-test-id styling.components.ui.calendar.focus-effect-gap
test("Calendar renders accessible month, week, navigation, and day contracts", () => {
  const markup = renderToStaticMarkup(
    React.createElement(Calendar, {
      month: new Date(2026, 0, 1),
      today: new Date(2026, 0, 15),
      captionLayout: "dropdown",
      fromMonth: new Date(2026, 0, 1),
      toMonth: new Date(2026, 11, 1),
      showWeekNumber: true,
      buttonVariant: "outline",
      size: "xs",
    }),
  );

  assert.match(
    markup,
    /^<div data-slot="calendar"[^>]*data-week-numbers="true"/u,
  );
  assert.match(
    markup,
    /<select[^>]*aria-label="Choose the Month"><option[^>]*>Jan<\/option>/u,
  );
  assert.match(
    markup,
    /<select[^>]*aria-label="Choose the Year">[\s\S]*?<option value="2026" selected="">2026<\/option>/u,
  );
  assert.match(markup, /aria-label="Go to the Previous Month"/u);
  assert.match(markup, /aria-label="Go to the Next Month"/u);
  assert.match(markup, /border border-primary-5 text-primary-12/u);
  assert.match(markup, /<td[^>]*role="rowheader"[^>]*>\s*<div[^>]*>01<\/div>/u);
  assert.match(markup, /data-day="2026-01-15"[^>]*data-today="true"/u);
  assert.match(markup, /aria-hidden="true"[^>]*class="size-4 rdp-chevron"/u);
});
