/** Tests public Pagination structure, link state, and page-action semantics. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrev as PaginationPrevious,
} from "@terra-symposium/styling/ui";

// @terra-test-id styling.components.ui.pagination.root
// @terra-test-id styling.components.ui.pagination.content
// @terra-test-id styling.components.ui.pagination.item
// @terra-test-id styling.components.ui.pagination.previous
// @terra-test-id styling.components.ui.pagination.next
test("Pagination renders a labeled navigation list and page actions", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      Pagination,
      { "aria-label": "Search results pages", "data-testid": "pagination" },
      React.createElement(
        PaginationContent,
        { "data-testid": "page-list" },
        React.createElement(
          PaginationItem,
          { "data-testid": "previous-item" },
          React.createElement(PaginationPrevious, { href: "/results?page=1" }),
        ),
        React.createElement(
          PaginationItem,
          null,
          React.createElement(
            PaginationLink,
            { href: "/results?page=2", isActive: true },
            "2",
          ),
        ),
        React.createElement(
          PaginationItem,
          { "data-testid": "next-item" },
          React.createElement(PaginationNext, { href: "/results?page=3" }),
        ),
      ),
    ),
  );

  assert.match(
    markup,
    /<nav role="navigation" aria-label="Search results pages"[^>]*data-testid="pagination"/u,
  );
  assert.match(markup, /class="[^"]*mx-auto[^"]*flex[^"]*justify-center/u);
  assert.match(markup, /data-testid="page-list"/u);
  assert.match(
    markup,
    /class="[^"]*flex-row[^"]*gap-1[^"]*"[^>]*data-testid="page-list"/u,
  );
  assert.match(markup, /aria-label="Go to previous page"/u);
  assert.match(markup, /href="\/results\?page=1"/u);
  assert.match(markup, /aria-current="page"/u);
  assert.match(markup, /href="\/results\?page=2"/u);
  assert.match(markup, /aria-label="Go to next page"/u);
  assert.match(markup, /href="\/results\?page=3"/u);
  assert.match(markup, />Previous<\/span>/u);
  assert.match(markup, />Next<\/span>/u);
});

// @terra-test-id styling.components.ui.pagination.link
// @terra-test-id styling.components.ui.pagination.disabled-click
test("PaginationLink marks the current page and prevents disabled navigation", () => {
  let enabledClicks = 0;
  const activeMarkup = renderToStaticMarkup(
    React.createElement(
      PaginationLink,
      { href: "/page/4", isActive: true, size: "sm", "aria-label": "Page 4" },
      "4",
    ),
  );
  assert.match(activeMarkup, /aria-current="page"/u);
  assert.match(activeMarkup, /aria-label="Page 4"/u);
  assert.match(activeMarkup, /href="\/page\/4"/u);
  assert.match(activeMarkup, />4<\/a>/u);

  const disabled = PaginationLink({
    href: "/page/5",
    disabled: true,
    onClick: () => enabledClicks++,
    children: "5",
  });
  assert.equal(disabled.props["aria-disabled"], "true");
  assert.equal(disabled.props.tabIndex, -1);
  assert.equal(enabledClicks, 0);
  let prevented = false;
  disabled.props.onClick?.({
    preventDefault: () => (prevented = true),
  } as React.MouseEvent<HTMLAnchorElement>);
  assert.equal(prevented, true);
  assert.equal(
    enabledClicks,
    0,
    "disabled link does not invoke the caller navigation callback",
  );
});
