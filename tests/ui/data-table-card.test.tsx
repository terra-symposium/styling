import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import { DataTableCard } from "../../src/components/data-table.tsx";
import type { MappedFormField } from "../../src/components/forms.tsx";

// @terra-test-id styling.components.data-table.card.render
test("DataTableCard composes a semantic table with its directory heading", () => {
  const markup = renderToStaticMarkup(
    React.createElement(DataTableCard, {
      title: "People",
      description: "Directory",
      rows: [{ id: "person-1", name: "Ada" }],
      columns: [{ key: "name", label: "Name", rowHeader: true }],
      rowKey: "id",
    }),
  );

  assert.match(markup, /<h3[^>]*>People<\/h3>/u);
  assert.match(markup, /<p[^>]*>Directory<\/p>/u);
  assert.match(markup, /data-slot="data-table"/u);
  assert.match(markup, /<th[^>]*scope="row"[^>]*><span[^>]*title="Ada">Ada<\/span><\/th>/u);
});

// @terra-test-id styling.components.data-table.card.toolbar
test("DataTableCard renders labelled toolbar fields alongside custom toolbar content", () => {
  const toolbarData: MappedFormField[] = [
    { type: "input", id: "search", inputType: "search", label: "Search people" },
  ];
  const markup = renderToStaticMarkup(
    React.createElement(DataTableCard, {
      title: "People",
      description: "Directory",
      toolbar: React.createElement("button", { type: "button" }, "Export"),
      toolbarData,
      children: React.createElement("div", null, "Custom table"),
    }),
  );

  assert.match(markup, /<button[^>]*>Export<\/button>/u);
  assert.match(markup, /<label[^>]*for="search"[^>]*>Search people<\/label>/u);
  assert.match(markup, /<input[^>]*type="search"[^>]*id="search"/u);
  assert.match(markup, /Custom table/u);
});

// @terra-test-id styling.components.data-table.card.actions
test("DataTableCard shows optional pagination, add, footer, and save actions", () => {
  const markup = renderToStaticMarkup(
    React.createElement(DataTableCard, {
      title: "People",
      description: "Directory",
      pagination: React.createElement("span", null, "Page 1"),
      add: React.createElement("button", { type: "button" }, "Add"),
      footer: React.createElement("span", null, "3 people"),
      save: () => undefined,
      saving: true,
      children: React.createElement("div", null, "Table"),
    }),
  );

  assert.match(markup, /Page 1/u);
  assert.match(markup, />Add<\/button>/u);
  assert.match(markup, /3 people/u);
  assert.match(markup, />Save<\/button>/u);
  assert.match(markup, /aria-busy="true"/u);
});
