/** Tests the public semantic table primitives and their style contracts. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@terra-symposium/styling/ui";

// @terra-test-id styling.components.ui.table.root
test("Table wraps the native table in a scroll container and forwards table props", () => {
  const markup = renderToStaticMarkup(
    React.createElement(Table, {
      className: "compact-table",
      "data-testid": "schedule",
    }),
  );
  assert.match(
    markup,
    /^<div class="relative w-full overflow-auto"><table style="border-collapse:collapse" class="w-full caption-bottom rounded border-primary-6 text-sm compact-table" data-testid="schedule"><\/table><\/div>$/u,
  );
});

// @terra-test-id styling.components.ui.table.header
test("TableHeader renders a styled thead and forwards attributes", () => {
  const markup = renderToStaticMarkup(
    React.createElement(TableHeader, {
      className: "header-tone",
      "data-testid": "head",
    }),
  );
  assert.match(
    markup,
    /^<thead class="\[&amp;_tr\]:border-b header-tone" data-testid="head"><\/thead>$/u,
  );
});

// @terra-test-id styling.components.ui.table.body
test("TableBody removes the final row border and forwards its content", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      TableBody,
      { className: "body-tone" },
      React.createElement(
        TableRow,
        null,
        React.createElement(TableCell, null, "North"),
      ),
    ),
  );
  assert.match(
    markup,
    /^<tbody class="\[&amp;_tr:last-child\]:border-0 body-tone"><tr[^>]*><td[^>]*>North<\/td><\/tr><\/tbody>$/u,
  );
});

// @terra-test-id styling.components.ui.table.footer
test("TableFooter applies its footer palette while keeping caller class", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      TableFooter,
      { className: "summary-footer", "data-testid": "summary" },
      React.createElement(
        TableRow,
        null,
        React.createElement(TableCell, null, "Total"),
      ),
    ),
  );
  assert.match(
    markup,
    /^<tfoot class="border-t bg-gray-100\/50 font-medium dark:bg-gray-800\/50 \[&amp;&gt;tr\]:last:border-b-0 summary-footer" data-testid="summary">/u,
  );
  assert.match(markup, />Total<\/td><\/tr><\/tfoot>$/u);
});

// @terra-test-id styling.components.ui.table.row
test("TableRow exposes hover and selected-state styling with forwarded state", () => {
  const markup = renderToStaticMarkup(
    React.createElement(TableRow, {
      className: "selected-row",
      "data-state": "selected",
      "data-testid": "lesson",
    }),
  );
  assert.match(
    markup,
    /^<tr class="border-b border-primary-6 transition-colors hover:bg-primary-2 data-\[state=selected\]:bg-primary-2 selected-row" data-state="selected" data-testid="lesson"><\/tr>$/u,
  );
});

// @terra-test-id styling.components.ui.table.head-cell
test("TableHead keeps header alignment and supports native scope attributes", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      TableHead,
      { scope: "col", className: "wide-heading" },
      "Lesson",
    ),
  );
  assert.match(
    markup,
    /^<th class="h-12 px-4 text-left align-middle font-medium text-primary-11 \[&amp;:has\(\[role=checkbox\]\)\]:pr-0 wide-heading" scope="col">Lesson<\/th>$/u,
  );
});

// @terra-test-id styling.components.ui.table.cell
test("TableCell applies compact checkbox spacing and preserves cell content", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      TableCell,
      { className: "numeric-cell", "data-testid": "duration" },
      "45 min",
    ),
  );
  assert.match(
    markup,
    /^<td class="p-4 align-middle print:p-2 \[&amp;:has\(\[role=checkbox\]\)\]:pr-0 numeric-cell" data-testid="duration">45 min<\/td>$/u,
  );
});

// @terra-test-id styling.components.ui.table.caption
test("TableCaption retains muted typography and forwards caption attributes", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      TableCaption,
      { className: "caption-note", "aria-label": "Schedule description" },
      "Weekly schedule",
    ),
  );
  assert.match(
    markup,
    /^<caption class="mt-4 text-sm text-gray-500 dark:text-gray-400 caption-note" aria-label="Schedule description">Weekly schedule<\/caption>$/u,
  );
});
