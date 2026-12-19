/**
 * tests/ui/data-table.test.ts
 */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import type {
  DataTableColumn,
  MappedFormField,
} from "@terra-symposium/styling/ui";
import {
  DataTable,
  DataTableContent,
  DataTableRow,
} from "../../src/components/data-table.tsx";

// @terra-test-id styling.components.data-table.content.rows
test("data table maps columns, missing values, custom renderers, detail rows, and pending row styling", () => {
  const rows = [{ id: "student-1", name: "Ada", age: null }];
  const markup = renderToStaticMarkup(
    React.createElement(DataTable, {
      rows,
      columns: [
        { key: "name", label: "Student", rowHeader: true, width: "wide" },
        { key: "age", label: "Age" },
        { key: "custom", label: "Position", render: (_row, index) => index },
      ],
      rowKey: "id",
      rowClassName: () => "student-row",
      pendingRowKey: "student-1",
      detail: () => React.createElement("span", null, "Student detail"),
    }),
  );

  assert.strictEqual(
    DataTable,
    DataTableContent,
    "the public component alias preserves the tested renderer",
  );
  assert.match(markup, /<th[^>]*>Student<\/th>/u);
  assert.match(markup, /<th[^>]*scope="row"[^>]*><span[^>]*title="Ada">Ada<\/span><\/th>/u);
  assert.match(
    markup,
    /title="—">—<\/span>/u,
    "null values use the visible missing-value marker",
  );
  assert.match(markup, /title="0">0<\/span>/u, "custom renderers receive the row index");
  assert.match(markup, /class="[^"]*opacity-60[^"]*student-row/u);
  assert.match(
    markup,
    /<td[^>]*colSpan="3"[^>]*><span>Student detail<\/span><\/td>/u,
  );
});

// @terra-test-id styling.components.data-table.row.presentation
test("data table row applies alignment, width, emphasis, and native row properties", () => {
  const markup = renderToStaticMarkup(
    React.createElement(DataTableRow, {
      rowProps: { "aria-label": "Student row" },
      emphasizeFirstColumn: true,
      cells: [
        {
          key: "student",
          content: "Ada",
          rowHeader: true,
          width: "wide",
          verticalAlign: "top",
        },
        {
          key: "score",
          content: 9,
          align: "right",
          width: "compact",
          textSize: "sm",
          height: "auto",
        },
      ],
    }),
  );

  assert.match(markup, /<tr[^>]*aria-label="Student row"/u);
  const rowHeader = markup.match(/<th[^>]*scope="row"[^>]*>/u)?.[0];
  assert.ok(rowHeader);
  assert.match(
    rowHeader,
    /class="[^"]*min-w-56[^"]*align-top[^"]*font-semibold/u,
  );
  assert.match(
    markup,
    /<td[^>]*class="[^"]*text-right[^"]*w-px[^"]*h-auto[^"]*text-sm[^"]*"[^>]*><span[^>]*title="9">9<\/span><\/td>/u,
  );
});

// @terra-test-id styling.components.data-table.content.empty
test("empty data uses a table row by default and an editor empty state inside its overflow frame", () => {
  const cols = [{ key: "name", label: "Name" }];
  const defaultMarkup = renderToStaticMarkup(
    React.createElement(DataTableContent, {
      rows: [],
      columns: cols,
      emptyState: {
        title: "No students",
        description: "Add a student to begin.",
      },
    }),
  );
  const editorMarkup = renderToStaticMarkup(
    React.createElement(DataTableContent, {
      rows: [],
      columns: cols,
      variant: "editor",
      emptyState: {
        title: "No students",
        description: "Add a student to begin.",
      },
    }),
  );

  assert.match(defaultMarkup, /<td[^>]*class="[^"]*p-0[^"]*"[^>]*colSpan="1"/u);
  assert.match(defaultMarkup, /No students/u);
  assert.match(defaultMarkup, /Add a student to begin\./u);
  assert.match(editorMarkup, /border-gray-6 overflow-x-auto border-t/u);
  assert.match(editorMarkup, /No students/u);
  assert.doesNotMatch(editorMarkup, /<table/u);
});

// @terra-test-id styling.components.data-table.content.mapped-fields
test("public DataTable renders typed mapped field controls with their validation associations", async () => {
  const field: MappedFormField = {
    type: "input",
    id: "student-name",
    name: "student-name",
    label: "Student name",
    value: "Ada",
    description: "Name shown in the student directory.",
    error: "Enter a student name.",
  };
  const cols: DataTableColumn<object>[] = [
    { key: "name", label: "Name", field: () => field },
  ];
  const { DataTable: PublicDataTable } =
    await import("@terra-symposium/styling/ui");
  const markup = renderToStaticMarkup(
    React.createElement(PublicDataTable, {
      rows: [{ name: "Ada" }],
      columns: cols,
    }),
  );

  assert.match(markup, /<input[^>]*id="student-name"[^>]*name="student-name"/u);
  assert.match(markup, /value="Ada"/u);
  assert.match(
    markup,
    /aria-describedby="student-name-description student-name-error"/u,
  );
  assert.match(markup, /aria-invalid="true"/u);
  assert.match(
    markup,
    /<label[^>]*class="[^"]*sr-only"[^>]*for="student-name">Student name<\/label>/u,
  );
  assert.match(
    markup,
    /id="student-name-description"[^>]*>Name shown in the student directory\.<\/p>/u,
  );
  assert.match(
    markup,
    /id="student-name-error" role="alert"[^>]*>Enter a student name\.<\/p>/u,
  );
});
