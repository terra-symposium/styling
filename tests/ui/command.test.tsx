/**
 * tests/ui/command.test.tsx
 * Covers public command palette and search dialog composition contracts.
 */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { it } from "node:test";
import {
  Cmd as Command,
  CmdDialog as CommandDialog,
  CmdEmpty as CommandEmpty,
  CmdGroup as CommandGroup,
  CmdInput as CommandInput,
  CmdItem as CommandItem,
  CmdList as CommandList,
  CmdSeparator as CommandSeparator,
  CmdShortcut as CommandShortcut,
  Dialog,
  DialogContent,
  SearchDialog,
  SearchEmpty,
} from "../../src/components/ui/index.js";

type Props = Record<string, unknown>;

function propsOf(element: React.ReactElement): Props {
  return element.props as Props;
}

function elementsOf(children: unknown): React.ReactElement[] {
  return React.Children.toArray(children).filter(
    React.isValidElement,
  ) as React.ReactElement[];
}

// @terra-test-id styling.components.ui.command.root
it("renders the public command root with its base surface, caller class, and forwarded attributes", () => {
  const markup = renderToStaticMarkup(
    <Command className="command-extra" data-testid="command-root">
      <span>Available actions</span>
    </Command>,
  );
  assert.match(markup, /data-testid="command-root"/u);
  assert.match(
    markup,
    /flex size-full flex-col overflow-hidden rounded-md bg-white text-primary-12 dark:bg-black command-extra/u,
  );
  assert.match(markup, /Available actions/u);
});

// @terra-test-id styling.components.ui.command.input
it("renders a controlled command input and only shows its clear control when actionable", () => {
  const onClear = () => undefined;
  const withClear = renderToStaticMarkup(
    <Command>
      <CommandInput
        value="terra"
        placeholder="Search actions"
        onClear={onClear}
      />
    </Command>,
  );
  assert.match(withClear, /placeholder="Search actions"/u);
  assert.match(withClear, /value="terra"/u);
  assert.match(withClear, /aria-label="Clear search query"/u);
  assert.match(withClear, /pr-8/u);

  const withoutClear = renderToStaticMarkup(
    <Command>
      <CommandInput value="" placeholder="Search actions" onClear={onClear} />
    </Command>,
  );
  assert.doesNotMatch(withoutClear, /aria-label="Clear search query"/u);
});

// @terra-test-id styling.components.ui.command.list
// @terra-test-id styling.components.ui.command.empty
// @terra-test-id styling.components.ui.command.group
// @terra-test-id styling.components.ui.command.separator
// @terra-test-id styling.components.ui.command.item
it("renders command primitives with list, group, item, separator, and empty-state contracts", () => {
  const markup = renderToStaticMarkup(
    <Command>
      <CommandList>
        <CommandGroup heading="Topics">
          <CommandItem value="civics">Civics</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandEmpty>No matching actions</CommandEmpty>
      </CommandList>
    </Command>,
  );
  assert.match(
    markup,
    /max-h-\[300px\] scroll-py-1 overflow-y-auto overflow-x-hidden/u,
  );
  assert.match(markup, /Topics/u);
  assert.match(markup, /overflow-hidden p-1 text-primary-12/u);
  assert.match(markup, /Civics/u);
  assert.match(markup, /role="separator"/u);
  assert.match(markup, /No matching actions/u);
});

// @terra-test-id styling.components.ui.command.shortcut
it("renders shortcut content with its default and caller classes", () => {
  const markup = renderToStaticMarkup(
    <CommandShortcut className="shortcut-extra" data-testid="shortcut">
      ⌘K
    </CommandShortcut>,
  );
  assert.match(markup, /data-testid="shortcut"/u);
  assert.match(
    markup,
    /ml-auto text-xs tracking-widest text-primary-10 shortcut-extra/u,
  );
  assert.match(markup, /⌘K/u);
});

// @terra-test-id styling.components.ui.command.dialog
it("wraps a command palette in the shared dialog with caller state and size", () => {
  const child = <span>Choose a page</span>;
  const dialog = CommandDialog({
    open: true,
    size: "md",
    className: "palette-extra",
    children: child,
    onOpenChange: () => undefined,
  });
  assert.equal(dialog.type, Dialog);
  assert.equal(dialog.props.open, true);
  const content = propsOf(dialog).children as React.ReactElement;
  assert.equal(content.type, DialogContent);
  assert.equal(content.props.size, "md");
  assert.equal(content.props.closeClassName, "top-4");
  assert.match(
    String(content.props.className),
    /overflow-hidden p-0 shadow-lg/u,
  );
  assert.match(String(content.props.className), /palette-extra/u);
  const command = elementsOf(content.props.children).at(-1);
  assert.ok(command);
  assert.equal(command.type, Command);
  assert.match(String(command.props.className), /\[&_\[cmdk-input\]\]:h-12/u);
  assert.equal(command.props.children, child);
});

// @terra-test-id styling.components.ui.command.search-dialog
it("composes search input, toolbar, result list, fallback, and loading state", () => {
  const onClear = () => undefined;
  const results = <span>Result item</span>;
  const toolbar = <nav>Filters</nav>;
  const customEmpty = <p>Nothing in this workspace</p>;
  const search = SearchDialog({
    open: true,
    header: <h2>Search pages</h2>,
    input: { value: "term", placeholder: "Search", onClear },
    toolbar,
    listClassName: "results-extra",
    fallback: customEmpty,
    children: results,
  });
  assert.equal(search.type, CommandDialog);
  assert.equal(search.props.open, true);
  const [header, input, actualToolbar, list] = elementsOf(
    search.props.children,
  );
  assert.equal(header.type, "h2");
  assert.equal(input.type, CommandInput);
  assert.equal(input.props.value, "term");
  assert.equal(input.props.onClear, onClear);
  assert.equal(actualToolbar.type, "nav");
  assert.equal(actualToolbar.props.children, "Filters");
  assert.equal(list.type, CommandList);
  assert.equal(list.props.className, "results-extra");
  const [empty, childResult] = elementsOf(list.props.children);
  assert.equal(empty.type, CommandEmpty);
  assert.equal(empty.props.children, customEmpty);
  assert.equal(childResult.type, "span");
  assert.equal(childResult.props.children, "Result item");

  const loading = SearchDialog({
    input: { value: "still searching" },
    loading: true,
    children: results,
  });
  const loadingList = elementsOf(loading.props.children).find(
    (element) => element.type === CommandList,
  );
  assert(loadingList);
  const loadingResults = elementsOf(loadingList.props.children);
  assert.equal(loadingResults.length, 1);
  assert.equal(loadingResults[0]?.type, "span");

  const defaultEmpty = SearchDialog({
    input: { value: "" },
    children: results,
  });
  const defaultList = elementsOf(defaultEmpty.props.children).find(
    (element) => element.type === CommandList,
  );
  assert(defaultList);
  const [defaultFallback] = elementsOf(
    elementsOf(defaultList.props.children)[0]?.props.children,
  );
  assert.equal(defaultFallback.type, SearchEmpty);
  assert.equal(defaultFallback.props.query, "");
});

// @terra-test-id styling.components.ui.command.search-empty.queries
it("renders an announced empty state for both empty and unmatched queries", () => {
  const noQuery = renderToStaticMarkup(<SearchEmpty query="" />);
  assert.match(noQuery, /role="status"/u);
  assert.match(noQuery, /aria-live="polite"/u);
  assert.match(noQuery, /Try another search term\./u);

  const unmatched = renderToStaticMarkup(
    <SearchEmpty query="civics & history" />,
  );
  assert.match(unmatched, /No results found/u);
  assert.match(unmatched, /civics &amp; history/u);
  assert.match(unmatched, /Check the spelling or try a broader term\./u);
});
