# Styling test coverage audit

This open checklist inventories repository-owned functions, documents, and configuration. It is not a coverage claim: unchecked items remain unverified. Tests are grouped by package domain in [`README.md`](README.md). A candidate test link names a likely owner, not proof that all listed cases are covered. Clear an item only after its relevant cases are asserted and the owning suite passes. Keep entries current when source or documentation changes.

## Scope and method

- Function entries identify the source path and line. Exercise the stated normal, edge, and failure scenarios; link or add assertions as each entry is completed.
- The scoped source map now has **415 entries across 76 source files** and passes the current Standards `readCoveragePlan` validator from the sibling checkout. It includes the audited component contracts, Checkbox form initialization and persistence, PasswordInput visibility lifecycle, Carousel navigation and selection behavior, all eleven Command declarations, context-menu and dropdown-menu wrapper composition, Empty upload selection/drop lifecycle, Drawer portal/panel/copy/layout contracts, RadioGroup selection/form lifecycle, FormSelect standalone submission and React Hook Form initialization/selection, Select composition and option styling, both scroll-control labels and forwarded panel options, spreadsheet workbook formulas and editable cell persistence, spreadsheet header/fill/border formatting, Word template generation and XML escaping, effects CSS compiler behavior, preview server routing/output behavior, clean-build's cache-preserving cleanup, the configured ESLint/Prettier/PostCSS/Tailwind package contracts, ToggleGroup context/override rendering, data-driven form layout/group/control/feedback contracts, UI form context and label/control/description/message relationships, Textarea render/ref/change/blur adapters, Pagination list/link/disabled-navigation behavior, Popover overlay/scroll-containment behavior, Tooltip trigger/content/arrow behavior, the authored variants demo input-to-table contract, Combobox controlled selection/search, empty-state, and stale-option behavior, message-scroller provider/root/viewport/content/item rendering, Sheet overlay/content/title/description layout, and the Hygiene runner's directly tested command classifier. The CI workflow pins a Standards testing action revision that validates the optional source map before running suites. Local source validation can use the sibling Standards checkout; the released package remains behind that pinned action source. Unrelated source and document tasks remain open. Checked items describe evidence but do not imply repository-wide completeness.
- Document entries require rendering, link checking, and content review. Execute documented commands against the current repository.
- Generated output, dependencies, vendored trees, bundled course viewers, and Portfolio pinned `projects/` snapshots are covered through build, package, and integration checks rather than individual upstream functions. Keep those boundaries under review when their inputs change.
- Put produced reports, screenshots, traces, and coverage under `tests/results/`.

## Function and executable source inventory

### `src/lib/variants-background-demo.tsx`

- [x] Authored Markdown parsing and rendering: [`tests/theme/variant-background.spec.ts`](theme/variant-background.spec.ts) visits the actual variants docs route and asserts the intro text with its inline `matrix` code, both matrix headers, all six color row labels in each table, and representative button/card variants. The coverage map links every declaration in this source file: public helpers/rendering behavior has direct output assertions, while private callbacks are owner-covered through the matrix assertions. The same browser case verifies hydration, pointer/keyboard background changes, computed table background, and screenshot capture. It does not prove responsive layout, cross-browser behavior, or visual regression thresholds.

### `src/lib/avatar.ts`

- [x] `getInitials`: [`tests/theme/utilities.test.ts`](theme/utilities.test.ts) checks first-name, surname, display-name, and email priority, whitespace trimming, uppercase initials, blank-value fallback, and empty output.

### `config/eslint.config.mjs`

- [x] Effective TypeScript and CommonJS behavior: [`tests/package/eslint-config.test.ts`](package/eslint-config.test.ts) runs the ESLint API against fixture source; it verifies unused-variable errors, the underscore-prefixed parameter exception, and the `.cjs` `require` override. Config tests should exercise the consuming API against representative file paths rather than assert config text.

### `config/prettier.config.cjs`

- [x] Formatting contract: [`tests/package/prettier-config.test.ts`](package/prettier-config.test.ts) resolves the repository configuration for TypeScript and MDX paths, then asserts actual formatting output, tab/quote/width options, MDX parser inference, and no prose reflow. It exercises Prettier's API rather than checking config source text.

### `config/styling-docs-astro.mjs`

- [x] Configured docs-site behavior: [`tests/package/docs-config.test.ts`](package/docs-config.test.ts) checks the local catalog, catchall, regex and named stylesheet aliases, source directory, React deduplication, and SSR inclusion.
- [x] `toStylingAliasEntry`: [`tests/package/docs-config.test.ts`](package/docs-config.test.ts) exercises object-shaped configuration with both string and regular-expression `find` keys and verifies the returned `[find, replacement]` entry. Keep this case because the config supports both array and object alias shapes even though the installed Docs config currently uses an array.
- `isDocsPackageFolder` is absent from the current source; this was a stale inventory entry, not an uncovered function.

### `config/tailwind.global.config.mjs`

- [x] Package configuration: [`tests/package/tailwind-global.test.ts`](package/tailwind-global.test.ts) imports the built package config and asserts its exact preset identity, component scan glob, shared `prose` safelist, and enabled preflight. This proves the declared config contract; generated stylesheet behavior remains owned by the stylesheet build checks.

### `config/tailwind.postcss.config.cjs`

- [x] Pipeline behavior: [`tests/package/postcss-config.test.ts`](package/postcss-config.test.ts) verifies import/nesting/Tailwind plugin order and runs the configured pipeline against isolated CSS, asserting import expansion and nested-selector flattening.

### Component documentation catalog

Current owners are [`docs/styling/1-colouring/2-components/_components.tsx`](../docs/styling/1-colouring/2-components/_components.tsx) and `2-components/_demos/*.tsx`; the former `components.tsx` inventory path and several named helpers no longer exist.

- **Demo compositions:** classify as authored examples, not independent product functions. The build checks demo/code synchronization; public component contracts belong to their component owners. Do not create one shallow test per demo.
- **Component catalog search and links:** [`ComponentCatalog`](../docs/styling/1-colouring/2-components/_components.tsx) remains uncovered because the installed Docs package (`@terra-symposium/docs@0.4.37`) sends `index.mdx` through the generic Markdown-to-block renderer. That renderer only compiles registered Docs tags; it does not evaluate arbitrary MDX imports or `client:load` components, so the browser shows the import and component tag as code and no search control exists. The shared owner fix is in Docs' generic `SiteMarkdownPage.astro`: load source `.mdx` modules through Astro's MDX integration and render their `Content` alongside the shared site layout. Add the Styling browser assertion after consuming a published Docs version with that generic loader; do not add a Styling-only route workaround.
- **API reference rendering:** [`ComponentReference`](../docs/styling/1-colouring/2-components/_components.tsx) is generated documentation output. Keep its generated API content covered by the build and demo/reference synchronization checks; add a route assertion if the docs site gains a browser suite.
- `createCatalogCols`, `createApiCols`, `isInGroup`, `matchesGroup`, `renderComponentCell`, and the named `*Demo` list came from the retired file and are absent from the current owner source; they are stale inventory rows, not open behaviors.

### `scripts/clean-build.mjs`

- [x] Cleanup contract: [`tests/tooling/clean-build.test.ts`](tooling/clean-build.test.ts) copies the unchanged script into temporary repo-shaped trees, verifies recursive sibling removal, preserves nested `dist/cache`, and checks missing-output directory creation.

### `scripts/compile-effects.cjs`

- [x] `main`: [`tests/theme/compile-effects.test.ts`](theme/compile-effects.test.ts) runs the command with isolated nested CSS and asserts both emitted rules in `dist/effects.css`.
- [x] `handleFailure`: the same suite runs without the input stylesheet and asserts the reported `ENOENT` path and nonzero exit status.

### `scripts/create-document-templates.mjs`

- [x] `createPowerPointTemplate`: [`tests/documents/templates.test.ts`](documents/templates.test.ts) verifies presentation content-type conversion while preserving other package entries, rejects missing content types and missing presentation overrides, and reports destination write failures. The conversion helper is isolated in `scripts/powerpoint-template.mjs` so these package contracts can run without executing the template-generation script.

### `scripts/generate-component-tsdocs.mjs`

- [x] `addGroup` and `compEntries`: [`tests/tooling/component-tsdocs.test.mjs`](tooling/component-tsdocs.test.mjs) checks representative domain groups and stable alphabetical output.
- [x] `titleFromSlug` and `capitalizeWord`: the same test checks every generated title, including the multiword Docs toolbar slug.
- [x] `describeExport`, `fmtSignature`, `serializeTag`, and `isCompExport`: the member assertions check inferred and overridden demo exports, inherited/ref signatures, and flattened JSDoc tags.
- [x] `literalDefaults` and `visit`: prop assertions check boolean defaults and string-literal choices for Accordion and ToggleGroup.
- [x] `displayParts`, `trimLine`, and `isSummaryLine`: summary assertions check readable multiline JSDoc, nonempty descriptions, and rejection of path/link descriptions.
- [x] Eight private mapping callbacks are linked individually in `config/test-coverage.json`; the generated key-union assertion and owning output checks exercise renderer lookup, choice filtering, default selection, summary extraction, and slug serialization.

### `scripts/hygiene-runner.mjs`

- [x] `isBuildOrTest`: [`tests/tooling/hygiene-runner-commands.test.mjs`](tooling/hygiene-runner-commands.test.mjs) directly checks case-insensitive command names, build/test argument forms, `docs:build`, false-positive `--test`, and `prebuild`. The helper is extracted from the side-effecting CLI entrypoint, and its argument matcher has its own source marker and linked assertion.
- [x] `process.argv` delimiter filter: [`tests/tooling/hygiene-runner.test.mjs`](tooling/hygiene-runner.test.mjs) runs the real entrypoint in scope-only mode and proves repeated standalone `--` tokens are removed while `--name=--`, command names, and flags are preserved. The only runtime callback in `hygiene-runner.mjs` is mapped to this assertion.
- [ ] Generated-directory symlink scan: the extension predicate is covered in [`tests/tooling/hygiene-runner.test.mjs`](tooling/hygiene-runner.test.mjs); filesystem discovery still needs configured-extension, nonmatch, broken-link, stat-failure, and no-outside-traversal cases.
- [x] Hygiene command filtering: `filterHygieneCommands` preserves ordinary commands and removes build/test gates in [`tests/tooling/hygiene-runner.test.mjs`](tooling/hygiene-runner.test.mjs); `hygiene-runner.mjs` delegates to that helper before invoking the engine. Package-scope command isolation remains a separate open repository-scope case.

### `scripts/run-docs-site.mjs` and `scripts/docs-site-process.mjs`

- [x] `run`: [`tests/tooling/docs-site-process.test.mjs`](tooling/docs-site-process.test.mjs) checks inherited spawn defaults, option overrides, successful return, thrown launch errors, nonzero child status, and the fallback failure code.
- [x] `handleSpawnErr` and `handleChildExit`: the same suite asserts the logged launch error, process exit code, normal child status, and signal propagation.
- [x] `registerSignalForwarder` and `forwardSignal`: an EventEmitter process double verifies listener registration and forwarding to the child.
- [x] The old `isDocsFolder` inventory entry is obsolete: no such declaration exists in the current runner. The current docs root is resolved from the installed Docs package, and build/preview startup is owned by the runner command path.

### `scripts/serve-docs-preview.mjs`

- [x] `handleRequest`: [`tests/tooling/preview-server.test.ts`](tooling/preview-server.test.ts) checks successful fixture-file responses, HEAD behavior, malformed request rejection, and traversal fallback.
- [x] `logServerStarted`: the same HTTP case verifies the startup URL is logged after the preview server listens.
- [x] `resolveFile`: the same case resolves the fixture index and rejects a decoded traversal path through the live HTTP handler.

### `scripts/hygiene.mjs`

- [ ] File behavior: execute or compile this source, including expected output and failure handling. No direct test file is linked yet.

### `site/src/pages/404.astro`

- [ ] File behavior: execute or compile this source, including expected output and failure handling. No direct test file is linked yet.

### `site/src/pages/[...slug].astro`

- [ ] File behavior: execute or compile this source, including expected output and failure handling. No direct test file is linked yet.

### `site/src/pages/styling/1-colouring/2-components/[component].astro`

- [ ] `getStaticPaths` (line 10): Test found, missing, unauthorized, and upstream-failure results. No direct test file is linked yet.
- [ ] `callback@11` (line 11): Test expected input/output, empty and boundary cases, and a relevant failure path. No direct test file is linked yet.

### `src/components/data-list.tsx`

- [x] `MappedList`: [`tests/ui/data-list.test.ts`](ui/data-list.test.ts) checks ordered output, custom key and item rendering, and direct React-node rendering with the unordered default.
- [x] `MetricGrid`: the same suite checks description-list semantics and class merging for the grid item and value.
- [x] Per-item callback: the source coverage map links its item projection to the ordered/custom and node-default assertions; this callback is owner-covered through those public list cases.
- These are server-rendered output contracts; no browser-specific behavior exists in these compositions.

### `src/components/data-table.tsx`

- [x] `DataTableRow`, `renderCell`, and `cellContentClass`: [`tests/ui/data-table.test.ts`](ui/data-table.test.ts) verifies row header semantics, native row props, alignment/width/emphasis classes, and rendered cell content.
- [x] `DataTableContent`, `renderColHeader`, and `renderTableRow`: the same suite exercises column labels, row headers, null markers, custom rendering with row indices, detail rows, pending styling, and both default/editor empty states.
- [x] `DataTable`: the suite imports and renders the public alias and asserts it remains the same tested renderer as `DataTableContent`.
- [x] Mapped `field` column integration: [`tests/ui/data-table.test.ts`](ui/data-table.test.ts) imports `DataTable`, `DataTableColumn`, and `MappedFormField` through the public `@terra-symposium/styling/ui` API and renders a typed descriptor. It verifies the screen-reader label, value, description and error nodes, and both `aria-describedby` targets. This caught and fixed the missing field layout in table cells.

### `src/components/docs/toolbar-frame.tsx`

- [x] `DocsToolbarFrame`: [`tests/ui/toolbar-frame.test.ts`](ui/toolbar-frame.test.ts) renders the public UI export and checks toolbar content, frame/scroll markers, sticky and print-hidden classes, and the decorative backdrop's hidden semantics. This is the assertion-bearing owner test linked in `config/test-coverage.json`.

### `src/components/field.tsx`

- [x] `Field`: [`tests/ui/field.test.ts`](ui/field.test.ts) checks default and horizontal orientation, group semantics, and forwarded props. These are server-rendered contracts; responsive layout and browser behavior are not asserted.
- [x] `FieldLabel`: [`tests/ui/field.test.ts`](ui/field.test.ts) checks label association, slot, custom class, and forwarded id.
- [x] `FieldDescription`: [`tests/ui/field.test.ts`](ui/field.test.ts) checks paragraph slot, custom class, id, and aria prop forwarding.
- [x] `FieldError`: [`tests/ui/field.test.ts`](ui/field.test.ts) checks empty output, explicit child precedence, duplicate removal, one-message output, and multiple-message alert/list output.

### `src/components/forms.tsx`

- The 16 runtime declarations in this file are now individually marked and linked in `config/test-coverage.json`; the named test IDs resolve to assertion-bearing cases in `tests/ui/forms.test.ts`. These server-rendered and direct adapter checks do not cover hydrated form submission or keyboard interaction.

- [x] `formLayoutClassName`: [`tests/ui/forms.test.ts`](ui/forms.test.ts) checks all eleven named presets against their resolved utility classes.
- [x] `FormFieldLayout`: [`tests/ui/forms.test.ts`](ui/forms.test.ts) renders vertical and horizontal layouts and checks required-label semantics plus linked description and alert IDs.
- [x] `FormErrText`: covered through the public `MappedFormFieldError` renderer; the test checks the absent-error state, name-derived and explicit-ID links, and the alert semantics.
- [x] `MappedFormFieldError`: [`tests/ui/forms.test.ts`](ui/forms.test.ts) checks null output without an error and linked alert output with an error.
- [x] `MappedFormControl`: [`tests/ui/forms.test.ts`](ui/forms.test.ts) checks input value and accessibility props and invokes the input, textarea, slider, and checkbox change adapters, including empty slider values and indeterminate checkbox state.
- [x] `handleInputChange`: invoked through `MappedFormControl` in [`tests/ui/forms.test.ts`](ui/forms.test.ts); the current input value reaches the callback.
- [x] `handleTextareaChange`: invoked through `MappedFormControl` in [`tests/ui/forms.test.ts`](ui/forms.test.ts); the current textarea value reaches the callback.
- [x] `handleCheckedChange`: invoked through `MappedFormControl` in [`tests/ui/forms.test.ts`](ui/forms.test.ts); indeterminate maps to `false`, checked maps to `true`.
- [x] `renderRadioOption` radio branch: [`tests/ui/forms.test.ts`](ui/forms.test.ts) verifies each option's label/control ID link, selected value, and per-option disabled state. `FormFieldLayout` gives the visible label an ID and the radiogroup references it with `aria-labelledby`; this is an SSR contract and does not prove keyboard selection or browser accessibility-tree behavior.
- [x] `MappedFormFields`: [`tests/ui/forms.test.ts`](ui/forms.test.ts) checks titled groups, a groups data object, checkbox associations, and radio label/value/disabled behavior. These checks use server-rendered markup.
- [x] `renderField`: covered through `MappedFormFields` grouping, generated IDs, custom-control labels, and radio option rendering in [`tests/ui/forms.test.ts`](ui/forms.test.ts).
- [x] `ConfirmationActions`: [`tests/ui/forms.test.ts`](ui/forms.test.ts) checks custom labels, busy and disabled rendering, and invokes both button callbacks. This does not test browser loading animation behavior.

### `src/components/ui/accordion.tsx`

- [x] `useAccordionVariant` (line 53): [`tests/ui/accordion.test.ts`](ui/accordion.test.ts) exercises all three parent variants and per-part overrides through the public API.
- [x] `AccordionItemRender` (line 63): [`tests/ui/accordion.test.ts`](ui/accordion.test.ts) checks variant spacing and custom class forwarding.
- [x] `AccordionTriggerRender` (line 91): [`tests/ui/accordion.test.ts`](ui/accordion.test.ts) checks all variant classes; [`tests/ui/interactive-controls.test.ts`](ui/interactive-controls.test.ts) checks the expanded button and trigger-panel association.
- [x] `AccordionContentRender` (line 134): [`tests/ui/accordion.test.ts`](ui/accordion.test.ts) checks all variant spacing and per-part override; [`tests/ui/interactive-controls.test.ts`](ui/interactive-controls.test.ts) checks the expanded region.
- [x] `Accordion` (line 180): [`tests/ui/accordion.test.ts`](ui/accordion.test.ts) checks root and part variant classes; [`tests/ui/interactive-controls.test.ts`](ui/interactive-controls.test.ts) checks expanded state and semantic links. Both assertion-bearing cases are linked in `config/test-coverage.json`. Radix owns keyboard behavior; this repo has no rendered Accordion docs demo route to exercise it in a browser.

### `src/components/ui/alert-dialog.tsx`

- [x] All ten exports: [`tests/ui/alert-dialog.test.tsx`](ui/alert-dialog.test.tsx) covers root props, composed portal/overlay/content slots, size and class overrides, title/description associations, and confirm/cancel actions including busy copy. These SSR assertions do not verify focus trapping, keyboard dismissal, or browser portal placement.

### `src/components/ui/alert.tsx`

- [x] `renderAlert`: [`tests/ui/alert.test.tsx`](ui/alert.test.tsx) checks alert semantics, default surface, forwarded attributes, and caller classes.
- [x] `renderAlertTitle` and `renderAlertDescription`: [`tests/ui/alert.test.tsx`](ui/alert.test.tsx) checks rendered content and class merging.
- [x] `statusAlert`: [`tests/ui/alert.test.tsx`](ui/alert.test.tsx) checks custom title, description precedence, children fallback, empty description, id, and class forwarding.
- [x] `AlertError`, `AlertSuccess`, `AlertWarning`, and `AlertInfo`: [`tests/ui/alert.test.tsx`](ui/alert.test.tsx) checks each default title and rendered status palette.

### `src/components/ui/avatar.tsx`

- [x] `renderAvatarRoot`, `renderAvatarImage`, and `renderAvatarFallback`: [`tests/ui/avatar.test.tsx`](ui/avatar.test.tsx) calls the exported forward-ref renderers and asserts slots, classes, image props, fallback content, and forwarded attributes.
- [x] `UserAvatar`: [`tests/ui/avatar.test.tsx`](ui/avatar.test.tsx) checks encoded profile-picture routes, cache-version query handling, alt text, and fallback composition.
- [x] `OrganisationAvatar`: [`tests/ui/avatar.test.tsx`](ui/avatar.test.tsx) checks encoded organisation routes, cache-version handling, alt text, and a missing-organisation render.
- The SSR contracts do not load remote images or verify the authenticated picture endpoints.

### `src/components/ui/badge.tsx`

- [x] `Badge`: [`tests/ui/badge.test.ts`](ui/badge.test.ts) checks default palette/size/shape, requested variants and native props, and `asChild` rendering through the child anchor.

### `src/components/ui/bubble.tsx`

- [x] `Bubble`: [`tests/ui/bubble.test.tsx`](ui/bubble.test.tsx) checks default and custom variant/alignment metadata, forwarded attributes, and a matrix covering all ten surface variants and their utility classes.
- [x] `BubbleContent`: the same suite checks readable child wrapping, caller classes, and forwarded live-region/data attributes.
- Variant-matrix lesson: test every public CVA variant against its intended class tokens; testing only the default and one special variant leaves regressions in unvisited map entries undetected.

### `src/components/ui/button-group.tsx`

- [x] `ButtonGroup`: [`tests/ui/button-group.test.tsx`](ui/button-group.test.tsx) checks the accessible group role, default horizontal layout, vertical layout, caller classes, and forwarded attributes.

### `src/components/ui/button.tsx`

- [x] `ButtonRender`: [`tests/ui/button.test.ts`](ui/button.test.ts) asserts native defaults, disabled and busy loading state, loading text, and slotted anchor semantics. The SSR contract does not exercise form submission state in a browser.
- [x] `ButtonLinkRender`: the same suite asserts anchor semantics, default underline treatment, available/selected control environments, and accessible text for an icon link.

### `src/components/ui/calendar.tsx`

- [x] `formatMonthDropdown`: [`tests/ui/calendar.test.tsx`](ui/calendar.test.tsx) asserts the abbreviated month in the rendered month dropdown.
- [x] `CalendarRoot`: the same test asserts the public calendar root slot and week-number state.
- [x] `CalendarChevron`: the same test asserts the orientation-specific icon output and decorative accessibility state.
- [x] `CalendarWeekNumber`: the same test asserts the row-header role and rendered week number.
- [x] `getNavButtonClassName`: the same test selects the outline class contract on both month controls.
- [x] `Calendar`: the same test asserts dropdown caption, month bounds, fixed-month output, and calendar metadata through the public component.
- [x] `CalendarDayButton`: the same test asserts the fixed current-day data attributes.
- [x] `focusDayButton`: [`tests/ui/calendar-focus.spec.ts`](ui/calendar-focus.spec.ts) mounts the public Calendar in a test-only Astro route emitted only when Playwright sets `STYLING_BROWSER_TESTS=true`. DayPicker's `autoFocus` marks its focus target; after the Astro island hydrates, the browser assertion verifies a Calendar day button receives DOM focus. The ordinary Docs component catalog still does not render its client MDX demos, so this isolated route tests the real package component without claiming the catalog route works. General calendar keyboard navigation, responsive behavior, and additional browsers remain unverified.

### `src/components/ui/card.tsx`

- [x] `CardRender`: [`ui/card.test.ts`](ui/card.test.ts) covers anchor polymorphism, disabled-link behavior, forwarded destination, and classes. Mapped as `styling.components.ui.card.root`; SSR does not prove browser layout or collapsible keyboard behavior.
- [x] `CardSummary`: [`ui/card.test.ts`](ui/card.test.ts) verifies the public collapsible summary trigger and expanded content. Mapped as `styling.components.ui.card.summary`; SSR does not prove keyboard disclosure behavior.
- [x] `CardHeaderRender`: [`ui/card.test.ts`](ui/card.test.ts) covers section header layout, top-right action placement, and forwarded attributes. Mapped as `styling.components.ui.card.header`; SSR does not prove browser layout or collapsible keyboard behavior.
- [x] `CardTitleRender`: [`ui/card.test.ts`](ui/card.test.ts) covers heading semantics and forwarded level/id attributes. Mapped as `styling.components.ui.card.title`; SSR does not prove browser layout or collapsible keyboard behavior.
- [x] `CardHeadingRender`: [`ui/card.test.ts`](ui/card.test.ts) covers selected heading tag and native props. Mapped as `styling.components.ui.card.heading`; SSR does not prove browser layout or collapsible keyboard behavior.
- [x] `CardDescriptionRender`: [`ui/card.test.ts`](ui/card.test.ts) covers paragraph semantics, custom class, and forwarded attributes. Mapped as `styling.components.ui.card.description`; SSR does not prove browser layout or collapsible keyboard behavior.
- [x] `CardActionRender`: [`ui/card.test.ts`](ui/card.test.ts) covers action slot and accessibility attributes. Mapped as `styling.components.ui.card.action`; SSR does not prove browser layout or collapsible keyboard behavior.
- [x] `CardTextRender`: [`ui/card.test.ts`](ui/card.test.ts) covers dynamic div output and inherited compact size typography. Mapped as `styling.components.ui.card.text`; SSR does not prove browser layout or collapsible keyboard behavior.
- [x] `CardQuoteRender`: [`ui/card.test.ts`](ui/card.test.ts) covers blockquote semantics, inherited type, and cite. Mapped as `styling.components.ui.card.quote`; SSR does not prove browser layout or collapsible keyboard behavior.
- [x] `CardMetaRender`: [`ui/card.test.ts`](ui/card.test.ts) covers selected citation tag and forwarded title. Mapped as `styling.components.ui.card.meta`; SSR does not prove browser layout or collapsible keyboard behavior.
- [x] `CardContentRender`: [`ui/card.test.ts`](ui/card.test.ts) covers inherited padding and content slot. Mapped as `styling.components.ui.card.content`; SSR does not prove browser layout or collapsible keyboard behavior.
- [x] `CardFooterRender`: [`ui/card.test.ts`](ui/card.test.ts) covers inherited padding and footer content. Mapped as `styling.components.ui.card.footer`; SSR does not prove browser layout or collapsible keyboard behavior.

### `src/components/ui/carousel.tsx`

- [x] Carousel region and API state: [`tests/ui/carousel.spec.ts`](ui/carousel.spec.ts) mounts the real component with three slides, confirms API publication and slide semantics, and checks pointer and captured arrow-key movement plus disabled states at both boundaries. This single browser journey exercises `CarouselRender`, selection updates, next/previous navigation, API publication and selection subscription, keyboard handling, content/item/control renderers, and `useCarousel`. The route imports the compiled `dist/global.css`; without the compiled utilities, the flex track collapses and Embla reports only one snap. Listener removal is exercised on page teardown but is not separately asserted with a spy. Browser-engine breadth and touch gestures remain unverified.

### `src/components/ui/checkbox.tsx`

- [x] `updateCheckboxValue`: [`tests/ui/checkbox-form.spec.ts`](ui/checkbox-form.spec.ts) confirms registered values and dirty/touched state are updated before the caller callback observes the new value.
- [x] `renderCheckbox`: [`tests/ui/checkbox.test.tsx`](ui/checkbox.test.tsx) asserts the public root's checked state, accessible name, disabled state, and forwarded attributes; the browser case verifies the registered form behavior.
- [x] `initializeFormValue`: [`tests/ui/checkbox-form.spec.ts`](ui/checkbox-form.spec.ts) waits for hydration and asserts `defaultChecked` seeds the empty form value without marking it dirty.
- [x] `handleCheckedChange`: the same browser case toggles the registered control and checks the persisted value and callback order.
- [x] `renderCheckboxIndicator`: [`tests/ui/checkbox.test.tsx`](ui/checkbox.test.tsx) renders the public indicator inside its Radix root and asserts caller class, test attribute, and content.

### `src/components/ui/collapsible.tsx`

- [x] `Collapsible`: [`tests/ui/collapsible.test.tsx`](ui/collapsible.test.tsx) checks the shared slot and forwarded root `id`, `data-*`, and child content.
- [x] `CollapsibleTrigger`: the same suite checks the slot, closed state, `aria-expanded`, button attributes, and trigger text.
- [x] `CollapsibleContent`: the same suite checks open-state rendering, region attributes, class, accessible label, and content.
- JSX runtime lesson: a `React` type-only import is erased, so JSX in this file raised `ReferenceError: React is not defined` under the test/build transform. Use a runtime React import when transformed JSX needs the identifier; the focused SSR tests caught this before the source scope was marked covered.

### `src/components/ui/combobox.tsx`

- [x] `ignoreValueChange`: [`tests/ui/combobox.spec.ts`](./ui/combobox.spec.ts) selects through a combobox with no callback; the default no-op keeps the public control usable.
- [x] `findOption`: the same browser suite verifies the default selected option, selected label, stale controlled option removal, and empty fallback. Each result is linked to source coverage.
- [x] `Combobox`: the browser journeys cover accessible trigger state, controlled value/search, caller-rendered options, empty selection, stale values, and the no-callback default.
- [x] `reportClearedSelection`: removing the currently selected option from the controlled list reports `null` and displays the empty trigger state.
- [x] `handleSearchClear`: clearing the query resets both the visible search input and the owning controlled search value.
- [x] `handleOptionSelect`: selecting another option updates the value; selecting it again clears it and closes the list.
- [x] `renderOptionItem`: a custom option renderer is visible as an accessible option and remains selectable through the public picker.

### `src/components/ui/command.tsx`

- [x] `renderCommandRoot`: [`tests/ui/command.test.tsx`](ui/command.test.tsx) renders the public `Command` root and checks its base surface classes, caller class, forwarded `data-testid`, and child content. This verifies the SSR contract, not interactive command selection.
- [x] `CommandDialog` (line 53): [`tests/ui/command.test.tsx`](ui/command.test.tsx) checks shared Dialog composition, controlled open state, size, close placement, palette surface, and retained children. Browser keyboard selection remains unverified.
- [x] `renderCommandInput`: [`tests/ui/command.test.tsx`](ui/command.test.tsx) checks controlled value, placeholder, conditional clear affordance, and input padding when clear is actionable.
- [x] `renderCommandList`, `renderCommandEmpty`, `renderCommandGroup`, `renderCommandSeparator`, and `renderCommandItem`: the same test renders the public primitives inside `Command` and asserts list sizing, group heading, separator role, option text, and empty-state content.
- [x] `CommandShortcut`: the same suite checks shortcut content, default/caller classes, and forwarded attributes.
- [x] `SearchEmpty` (line 237): [`tests/ui/command.test.tsx`](ui/command.test.tsx) checks the polite status role, empty-query guidance, unmatched query text, and escaped markup.
- [x] `SearchDialog` (line 274): [`tests/ui/command.test.tsx`](ui/command.test.tsx) checks header/input/toolbar/list order, forwarded query and clear handler, custom/default empty state, loading suppression, and result retention. Keyboard navigation and actual dialog interaction remain unverified.

### `src/components/ui/context-menu.tsx`

- [x] Nine wrapper declarations: [`tests/ui/context-menu.test.tsx`](../tests/ui/context-menu.test.tsx) calls the public forward-ref render functions and checks portal/panel composition, collision defaults, item variants and states, inset layout, indicators, forwarded attributes, and shortcut content. This verifies wrapper output; browser context-menu invocation and keyboard behavior remain unverified.

### `src/components/ui/dialog.tsx`

- [x] `renderDialogTrigger` (line 45): [`tests/ui/dialog.test.tsx`](ui/dialog.test.tsx) checks Radix root state and trigger class, data attribute, children, and forwarding through the public wrapper. Pointer/keyboard opening is not covered by this unit case.
- [x] `renderDialogOverlay` (line 74): [`tests/ui/dialog.test.tsx`](ui/dialog.test.tsx) checks the full-screen backdrop classes and caller overlay class through the public `DialogContent` composition.
- [x] `renderDialogContent` (line 103): [`tests/ui/dialog.test.tsx`](ui/dialog.test.tsx) checks forwarded ARIA, size and surface classes, error-context value, default close action, explicit close suppression, body classes, and both scroll policies. Portal behavior in a browser remains unverified.
- [x] `DialogHeader` (line 218): [`tests/ui/dialog.test.tsx`](ui/dialog.test.tsx) checks hidden heading markup, caller attributes/classes, and the context-provided polite status message.
- [x] `DialogFooter` (line 246): [`tests/ui/dialog.test.tsx`](ui/dialog.test.tsx) checks default and grid layouts, caller class/id, and the optional Radix close action.
- [x] `renderDialogTitle` (line 285): [`tests/ui/dialog.test.tsx`](ui/dialog.test.tsx) checks heading typography, id forwarding, and caller class.
- [x] `renderDialogDescription` (line 302): [`tests/ui/dialog.test.tsx`](ui/dialog.test.tsx) checks description slot/id/text and optional Hint wrapping. Full browser interaction with the hint remains unverified.

### `src/components/ui/drawer.tsx`

- [x] `DrawerOverlayRender` and `DrawerContentRender`: [`tests/ui/drawer.test.tsx`](ui/drawer.test.tsx) asserts overlay defaults and caller props, portal composition, panel styles, handle accessibility, and child/attribute forwarding. This checks wrapper composition, not an opened Vaul gesture journey.
- [x] `DrawerTitleRender` and `DrawerDescriptionRender`: the same test verifies forwarded refs, ids, caller classes, heading/body styles, and accessible copy.
- [x] `Drawer`, `DrawerHeader`, and `DrawerFooter`: the same test checks default and disabled background scaling plus layout classes, child content, ids, and forwarded attributes.

### `src/components/ui/dropdown-menu.tsx`

- [x] `DropdownMenuSubTriggerRender`, `DropdownMenuSubContentRender`, and `DropdownMenuContentRender`: [`tests/ui/dropdown-menu.test.tsx`](ui/dropdown-menu.test.tsx) checks inset chevron composition, submenu panel props, the main panel portal, default collision/side offsets, and caller overrides. It inspects wrapper output; opening, focus, and keyboard behavior remain Radix browser-level contracts.
- [x] `DropdownMenuItemRender`, `DropdownMenuCheckboxItemRender`, and `DropdownMenuRadioItemRender`: the same test covers disabled/destructive/inset item output, the destructive variant override, checked/value forwarding, and check/radio indicator composition.
- [x] `DropdownMenuLabelRender`, `DropdownMenuSeparatorRender`, and `DropdownMenuShortcutRender`: the same test checks inset label styles, separator slot/orientation/attributes, and shortcut semantics/classes.

### `src/components/ui/empty.tsx`

- [x] `Empty` and `EmptyState`: [`tests/ui/empty.test.tsx`](ui/empty.test.tsx) checks preview/panel layout, title, description, action, upload label and accept type, disabled/loading output, and caller content.
- [x] `handleDragOver` and `handleDragLeave`: [`tests/ui/empty.spec.ts`](ui/empty.spec.ts) checks highlight on entry, retained state when moving into a child, clearing when leaving the label, and no highlight while disabled.
- [x] `handleDrop`: the same browser case drops two files and verifies only the first is delivered; disabled uploads do nothing.
- [x] `handleFileChange`: the browser case selects a file, verifies delivery, checks the input reset, and selects the same file again to prove repeat selection works.

### `src/components/ui/form-select.tsx`

- [x] `FormSelect`, `toPrimitiveValue`, and `getInitialValue`: [`tests/ui/form-select.test.tsx`](ui/form-select.test.tsx) checks default and empty values, accessible naming/invalid/required state, and standalone hidden-input submission including disabled empty values.
- [x] `initializeFormField` and `handleValueChange`: [`tests/ui/form-select.spec.ts`](ui/form-select.spec.ts) verifies a default value initializes an empty React Hook Form field, then checks selected and empty values, dirty/touched state, and that the caller observes the already-updated value.
- [x] Both option renderers, `FormSelectOption`, and `FormSelectOpts`: the same browser spec checks data-driven children, disabled options, label/children precedence, and selection through composed option helpers.
- [ ] Remaining interaction gaps: controlled-value updates from a parent rerender, required native submission behavior, keyboard-only selection/dismissal, and responsive select panel geometry are not covered by this slice.

### `src/components/ui/form.tsx`

- [x] `useOptionalFormContext`: [`tests/ui/form.test.tsx`](ui/form.test.tsx) verifies the no-provider `null` state and the active `FormProvider` state.
- [x] `useFormField` and `FormField`: the same public composition asserts the generated field IDs and React Hook Form controller value.
- [x] `FormItemRender`, `FormLabelRender`, and `FormControlRender`: the test verifies one native form, a label-to-input `for`/`id` link, the description relationship, and the non-invalid state.
- [x] `FormDescriptionRender` and `FormMessageRender`: the test verifies the generated description ID and fallback alert message. Validation-error message replacement, calls outside a field, refs, and hydration remain uncovered.

### `src/components/ui/hint.tsx`

- [x] `Hint`: [`tests/ui/hint.test.tsx`](ui/hint.test.tsx) checks the default decorative icon, the no-icon path, trigger content/attribute preservation, and the focusable wrapper for disabled controls. SSR does not prove that tooltip content opens or that the trigger responds to keyboard interaction.

### `src/components/ui/index.ts`

- [ ] File behavior: execute or compile this source, including expected output and failure handling. No direct test file is linked yet.

### `src/components/ui/input-otp.tsx`

- [x] `renderInputOTP`: [`ui/input-otp.test.ts`](ui/input-otp.test.ts) verifies max length/value/accessible name, input styling, and container class routing. Mapped as `styling.components.ui.input-otp.root`; SSR does not verify keyboard entry or hydration.
- [x] `renderInputOTPGroup`: the same suite verifies slot layout classes and forwarded data attributes. Mapped as `styling.components.ui.input-otp.group`.
- [x] `renderInputOTPSlot`: the same suite supplies active slot context and verifies the character, focus ring, fake caret, and forwarded attributes. Mapped as `styling.components.ui.input-otp.slot`.
- [x] `renderInputOTPSeparator`: the same suite verifies separator semantics, decorative icon, and forwarded label/class. Mapped as `styling.components.ui.input-otp.separator`.

### `src/components/ui/input.tsx`

- [x] `renderInput`: [`tests/ui/input.test.tsx`](ui/input.test.tsx) checks native props, icon-only and prefix/suffix layouts, clear-button visibility for trimmed values, and controlled/file registration exclusions. SSR assertions do not prove browser focus styling or native file selection.
- [x] `normalizeRegisteredValue`: same suite checks number conversion for valid, empty, and malformed text plus hidden-object JSON conversion through a caller `setValueAs` adapter. It does not define validation for non-finite numeric values.
- [x] `attachInputRef`: same suite calls both registered and forwarded object/function refs for mount and unmount.
- [x] `handleInputChange` and `handleInputBlur`: same suite asserts registered handlers run and caller blur follows the form blur; caller-controlled `onChange` intentionally bypasses registration.
- [x] `clearInput`: same suite checks clear writes an empty value with dirty/touched/validation flags before the caller callback. A browser interaction is not covered; the handler is invoked directly.

### `src/components/ui/label.tsx`

- [x] `renderLabel`: [`tests/ui/label.test.tsx`](ui/label.test.tsx) checks `htmlFor`, shared label styling, disabled-aware peer classes, caller classes, ARIA, and data attributes.

### `src/components/ui/marquee.tsx`

- [ ] Partial public rendering assertions: [`tests/ui/marquee.test.tsx`](ui/marquee.test.tsx) checks fixed row count, deterministic term order, repeated copies, decorative versus keyboard-focusable semantics, row labels, hover pause styling, reverse direction, duration, and easing. The source is not yet included in the validated map because nested layout and input lifecycle behavior is still open.
- [ ] Measurement lifecycle: `setupLayoutEffect`, `updateLayout`, `updateOnNextFrame`, and `cleanupLayoutEffect` still need browser assertions for measured rows/copies, resize/font updates, hidden-before-measure behavior, random delay stability, and observer/listener cleanup.
- [ ] Pointer and keyboard pause lifecycle: `holdRow`, `releaseRow`, `holdRowWithKeyboard`, `releaseRowWithKeyboard`, and `releaseRow` still need browser assertions for primary/non-primary pointer handling, cancellation/lost capture, Enter/Space press and release, disabled pause mode, and blur cleanup.

### `src/components/ui/message-scroller.tsx`

- [x] `MessageScrollerProvider`: [`tests/ui/message-scroller.test.tsx`](ui/message-scroller.test.tsx) verifies the provider enables the public composition and item output.
- [x] `MessageScroller`: the same suite checks slot, base layout, caller class, and forwarded attributes.
- [x] `MessageScrollerViewport`: checks the accessible region name, focusability, class merge, and scroll container output.
- [x] `MessageScrollerContent`: checks log semantics, additions relevance, child content, layout, and spacer.
- [x] `MessageScrollerItem`: checks default and explicit scroll anchoring, message IDs, classes, and forwarded props.
- Scope limit: server rendering verifies wrapper contracts; it does not exercise hydration, automatic scrolling, or browser focus behavior.

### `src/components/ui/message.tsx`

- [x] `MessageGroup`: [`tests/ui/message.test.tsx`](ui/message.test.tsx) checks its slot, default/caller classes, child content, and forwarded accessible attributes.
- [x] `Message`: the same suite checks default and end alignment, row metadata, caller classes, and forwarded IDs.
- [x] `MessageContent`: the same suite checks nested readable content, caller classes, and data attributes.
- [x] `MessageHeader`: the same suite checks the compact metadata slot, caller classes, and `aria-live` forwarding.
- Scope limit: these checks use server-rendered markup. They do not test scrolling, hydration, or responsive layout.

### `src/components/ui/pagination.tsx`

- [x] `Pagination`, `PaginationContentRender`, and `PaginationItemRender`: [`tests/ui/pagination.test.tsx`](ui/pagination.test.tsx) checks navigation semantics, forwarded attributes, list layout, and action wrapper output.
- [x] `PaginationLink` and `preventDisabledPaginationNavigation`: the same suite verifies current-page naming, active state, link destination, disabled semantics, and that a disabled click prevents navigation without calling the supplied handler.
- [x] `PaginationPrevious` and `PaginationNext`: the same public composition asserts accessible labels, destination links, and visible action labels.

### `src/components/ui/password-input.tsx`

- [x] `renderPasswordInput`: [`tests/ui/password-input.spec.ts`](ui/password-input.spec.ts) verifies the initial concealed input, forwarded autocomplete/value, accessible show/hide button, and both visibility states after hydration.
- [x] `invertVisibility` and `toggleVisibility`: the same browser journey proves the state inversion and click handler through the public control. The source-coverage plan records them as owner-covered by this test.

### `src/components/ui/popover.tsx`

- [x] `renderPopoverContent`: [`tests/ui/popover.test.tsx`](ui/popover.test.tsx) invokes the public content renderer and checks centered/default placement, collision padding, overlay classes, forwarded ref, and caller attributes.
- [x] `stopContentScrollPropagation`: the same test invokes both wheel and touch handlers and asserts propagation is stopped. It verifies the handler contract without mounting a browser DOM.

### `src/components/ui/portal-container.tsx`

- [x] `usePortalContainer` and `PortalContainerProvider`: [`tests/ui/portal-container.test.ts`](ui/portal-container.test.ts) verifies no provider, a mounted target, and a `null` target. Their assertion-bearing case is linked in `config/test-coverage.json`.

### `src/components/ui/progress.tsx`

- [x] `Progress`: [`tests/ui/interactive-controls.test.ts`](ui/interactive-controls.test.ts) verifies percentage/indicator mapping, default label and progressbar range, custom root class, non-finite value normalization to zero, and `aria-labelledby` precedence. Its assertion-bearing test is linked in `config/test-coverage.json`; this checks server markup, not animated browser appearance.

### `src/components/ui/radio-group.tsx`

- [x] `renderRadioGroup`: [`tests/ui/radio-group.test.tsx`](ui/radio-group.test.tsx) checks accessible group naming, controlled selected value, caller attributes, and item semantics through server rendering.
- [x] `initializeRadioValue` and `handleRadioValueChange`: [`tests/ui/radio-group.spec.ts`](ui/radio-group.spec.ts) waits for hydration, verifies default selection populates form state without dirtying/touching it, then selects another option and confirms state is saved before the caller callback.
- [x] `renderRadioGroupItem` and `renderRadioGroupIndicator`: the SSR test checks the selected and disabled item states, secondary treatment, indicator slot/classes, and forwarded attributes.
- [x] `renderRadioGroupCard`: the SSR test verifies selected state, two treatment/size combinations, forwarded props, and child copy. These wrapper tests do not retest Radix keyboard navigation or browser focus behavior.

### `src/components/ui/resizable.tsx`

- [x] `ResizableGrip`: [`tests/ui/resizable.test.ts`](ui/resizable.test.ts) checks vertical separator semantics, forwarded attributes/classes, and optional decorative grip markup. Its assertion-bearing case is linked in `config/test-coverage.json`.

### `src/components/ui/scroll-area.tsx`

- [x] `renderScrollArea`: [`tests/ui/scroll-area.test.ts`](ui/scroll-area.test.ts) verifies root/viewport class routing and content/attribute output through the public API. Its assertion-bearing case is linked in `config/test-coverage.json`.
- [x] `renderScrollBar`: the same suite verifies horizontal orientation, track geometry, and forwarded attributes inside the Radix root context; its assertion-bearing case is mapped in `config/test-coverage.json`.

### `src/components/ui/select.tsx`

- [x] `Select`: [`tests/ui/select.test.tsx`](ui/select.test.tsx) checks root composition, trigger attributes, selected option semantics, labels, separators, and rendered options.
- [x] `SelectTriggerRender`: checks size, variant, caller class, and chevron suppression.
- [x] `SelectScrollUpButtonRender` and `SelectScrollDownButtonRender`: checks both accessible labels through the public content wrapper.
- [x] `SelectContentRender`: checks non-portalled content composition, position, classes, and scroll-control placement.
- [x] `SelectLabelRender`, `SelectItemRender`, and `SelectSeparatorRender`: checks group/option roles, checked state, labels, and separator output.
- Scope limit: static rendering does not prove keyboard selection or portal behavior; Radix owns those interactions.

### `src/components/ui/separator.tsx`

- [x] `renderSeparator`: [`tests/ui/separator.test.tsx`](ui/separator.test.tsx) checks default decorative output, accessible horizontal semantics, and vertical geometry and orientation.

### `src/components/ui/sheet.tsx`

- [x] `SheetOverlayRender`: [`tests/ui/sheet.test.tsx`](ui/sheet.test.tsx) checks the overlay's Radix primitive, merged classes, and forwarded props.
- [x] `SheetContentRender`: the same suite checks portal composition, edge placement, variant, caller classes, and close affordance.
- [x] `SheetHeader`: checks semantic wrapper element and merged class/children.
- [x] `SheetFooter`: checks semantic wrapper element and merged class/children.
- [x] `SheetTitleRender`: checks title primitive, ID, class, and children.
- [x] `SheetDescriptionRender`: checks description primitive, ID, class, and tooltip hint composition.

### `src/components/ui/sidebar.tsx`

- [ ] `useSidebar` (line 49): Test expected input/output, empty and boundary cases, and a relevant failure path. No direct test file is linked yet.
- [ ] `SidebarProviderRender` (line 64): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `subscribeToMobileBreakpoint` (line 79): Test expected input/output, empty and boundary cases, and a relevant failure path. No direct test file is linked yet.
- [ ] `updateMobileState` (line 84): Test successful mutation, duplicate/conflict, validation, and failed-write behavior. No direct test file is linked yet.
- [ ] `removeMobileBreakpointListener` (line 88): Test successful mutation, duplicate/conflict, validation, and failed-write behavior. No direct test file is linked yet.
- [ ] `applySidebarOpenState` (line 106): Test expected input/output, empty and boundary cases, and a relevant failure path. No direct test file is linked yet.
- [ ] `invertSidebarOpenState` (line 121): Test expected input/output, empty and boundary cases, and a relevant failure path. No direct test file is linked yet.
- [ ] `toggleSidebarState` (line 125): Test expected input/output, empty and boundary cases, and a relevant failure path. No direct test file is linked yet.
- [ ] `handleSidebarShortcut` (line 137): Test expected input/output, empty and boundary cases, and a relevant failure path. No direct test file is linked yet.
- [ ] `subscribeToSidebarShortcut` (line 148): Test expected input/output, empty and boundary cases, and a relevant failure path. No direct test file is linked yet.
- [ ] `removeSidebarShortcut` (line 150): Test successful mutation, duplicate/conflict, validation, and failed-write behavior. No direct test file is linked yet.
- [ ] `createSidebarContextValue` (line 161): Test successful mutation, duplicate/conflict, validation, and failed-write behavior. No direct test file is linked yet.
- [ ] `SidebarRender` (line 220): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `SidebarTriggerClick` (line 315): Test expected input/output, empty and boundary cases, and a relevant failure path. No direct test file is linked yet.
- [ ] `SidebarTriggerRender` (line 325): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `handleClick` (line 333): Test expected input/output, empty and boundary cases, and a relevant failure path. No direct test file is linked yet.
- [ ] `SidebarRailRender` (line 359): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `SidebarInsetRender` (line 392): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `SidebarInputRender` (line 415): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `SidebarHeaderRender` (line 428): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `SidebarFooterRender` (line 442): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `SidebarSeparatorRender` (line 456): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `SidebarContentRender` (line 469): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `updateSidebarScrollState` (line 478): Test successful mutation, duplicate/conflict, validation, and failed-write behavior. No direct test file is linked yet.
- [ ] `initializeSidebarScroll` (line 492): Test expected input/output, empty and boundary cases, and a relevant failure path. No direct test file is linked yet.
- [ ] `attachSidebarScrollElement` (line 502): Test expected input/output, empty and boundary cases, and a relevant failure path. No direct test file is linked yet.
- [ ] `SidebarGroupRender` (line 549): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `SidebarGroupLabelRender` (line 571): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `SidebarGroupActionRender` (line 597): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `SidebarGroupContentRender` (line 615): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `SidebarMenuRender` (line 629): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `SidebarMenuItemRender` (line 643): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `SidebarMenuButtonRender` (line 686): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `SidebarMenuActionRender` (line 718): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `SidebarMenuBadgeRender` (line 741): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `SidebarMenuSkeletonRender` (line 769): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `createSkeletonWidth` (line 776): Test successful mutation, duplicate/conflict, validation, and failed-write behavior. No direct test file is linked yet.
- [ ] `SidebarMenuSubRender` (line 796): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `SidebarMenuSubItemRender` (line 810): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.
- [ ] `SidebarMenuSubButtonRender` (line 823): Render each state; check interactions, accessibility, loading, and error behavior. No direct test file is linked yet.

### `src/components/ui/skeleton.tsx`

- [x] `Skeleton`: [`tests/ui/skeleton.test.ts`](ui/skeleton.test.ts) checks the default hidden loading status, named status and forwarded attributes, caller classes, and explicit visibility override.

### `src/components/ui/slider.tsx`

- [x] `Slider` and `getSliderValues`: [`tests/ui/slider.test.tsx`](ui/slider.test.tsx) checks default endpoints, controlled and default values, single and multi-thumb counts, accessible names, caller classes, and labelled-by forwarding. All three cases are linked in `config/test-coverage.json`.
- [x] `renderThumb`: the same cases assert single-value labels, two-thumb minimum/maximum names, and indexed labels for three values.
- [x] `renderSliderTrack`, `renderSliderRange`, and `renderSliderThumb`: the parts case composes the public wrappers under `Slider` and checks primitive styling, caller classes, data attributes, and accessible name forwarding. Radix owns pointer and keyboard value changes; those interactions are not covered here.

### `src/components/ui/sonner.tsx`

- [x] `Toaster`: [`tests/ui/sonner.test.tsx`](ui/sonner.test.tsx) imports the public package export and asserts the notification region's accessible name, polite announcement mode, relevant update types, and non-atomic updates. This verifies the server-rendered accessibility surface; toast interactions and icon/color rendering remain unverified.

### `src/components/ui/spinner.tsx`

- [x] `Spinner`: [`tests/ui/interactive-controls.test.ts`](ui/interactive-controls.test.ts) checks the outer Loading status, decorative SVG, default size/spin classes, caller class, and forwarded `data-testid`/title. Its assertion-bearing test is linked in `config/test-coverage.json`. Carbon assigns `role="img"` to labelled SVGs, so the status label belongs on the wrapper; animation timing remains unverified.

### `src/components/ui/switch.tsx`

- [x] `renderSwitch`: [`tests/ui/switch.test.ts`](ui/switch.test.ts) checks accessible mixed, unchecked, and checked SSR states, plus indeterminate styling and forwarded attributes. Its assertion-bearing case is linked in `config/test-coverage.json`; pointer and keyboard changes remain unverified.
- [x] `renderSwitchThumb`: the same suite renders the public thumb wrapper inside a Radix root and verifies its transition class and forwarded class/data attribute. Its assertion-bearing case is linked in `config/test-coverage.json`.

### `src/components/ui/table.tsx`

- [x] `renderTable`: [`ui/table.test.ts`](ui/table.test.ts) verifies the public scroll wrapper, native table class, and forwarded attributes. Mapped as `styling.components.ui.table.root`.
- [x] `renderTableHeader`: the same suite verifies the `thead` separator style and forwarded attributes. Mapped as `styling.components.ui.table.header`.
- [x] `renderTableBody`: the same suite verifies final-row border removal and nested row/cell output. Mapped as `styling.components.ui.table.body`.
- [x] `renderTableFooter`: the same suite verifies footer palette, caller class, forwarded attributes, and child content. Mapped as `styling.components.ui.table.footer`.
- [x] `renderTableRow`: the same suite verifies hover/selected classes and state/data attributes. Mapped as `styling.components.ui.table.row`.
- [x] `renderTableHead`: the same suite verifies header geometry, native scope, and content. Mapped as `styling.components.ui.table.head-cell`.
- [x] `renderTableCell`: the same suite verifies cell spacing, custom class, attributes, and content. Mapped as `styling.components.ui.table.cell`.
- [x] `renderTableCaption`: the same suite verifies muted caption style, accessible label, and text. Mapped as `styling.components.ui.table.caption`.

### `src/components/ui/tabs.tsx`

- [x] `renderTabsList`: [`tests/ui/interactive-controls.test.ts`](ui/interactive-controls.test.ts) verifies list accessible naming, line variant marker, and line layout class. This assertion-bearing case is linked in `config/test-coverage.json`.
- [x] `renderTabsTrigger`: the same test verifies selected state and caller class forwarding.
- [x] `renderTabsContent`: the same test verifies selected panel content and caller class forwarding.

### `src/components/ui/textarea.tsx`

- [x] `renderTextarea`: [`tests/ui/textarea.test.tsx`](ui/textarea.test.tsx) invokes the public `Textarea` render path and checks its native textarea semantics, generated control classes, caller class, and forwarded attributes.
- [x] `attachTextareaRef`: the same test invokes the element ref with an element and `null`, verifying the external object ref receives both mount and unmount values.
- [x] `handleTextareaChange` and `handleTextareaBlur`: the same test invokes the rendered native handlers and verifies the caller handlers run in the expected order. This checks the no-form adapter path; React Hook Form registration behavior is covered separately by form integration tests.

### `src/components/ui/toggle-group.tsx`

- [x] `renderToggleGroup`: [`tests/ui/toggle-group.test.ts`](ui/toggle-group.test.ts) verifies the public radiogroup semantics, forwarded root attributes, and variant/size inheritance.
- [x] `renderToggleGroupItem`: the same suite checks inherited styles and explicit item overrides, controlled pressed state, disabled output, and forwarded accessibility/data attributes. SSR does not verify arrow-key navigation; that behavior is owned by Radix.

### `src/components/ui/toggle.tsx`

- [x] `renderToggle`: [`tests/ui/toggle.test.ts`](ui/toggle.test.ts) checks default off state, explicit pressed state, variant/size classes, disabled output, accessible name, and forwarded data attributes. Its assertion-bearing case is linked in `config/test-coverage.json`; keyboard interaction remains unverified.

### `src/components/ui/tooltip.tsx`

- [x] `renderTooltipContent` and `Arrow`: [`tests/ui/tooltip.test.tsx`](ui/tooltip.test.tsx) checks the public content renderer's default offset/collision padding, large size and caller classes, forwarded ref/attributes, arrow wrapper, and decorative SVG geometry/semantics.
- [x] `TextTooltip`: the same suite checks empty content returns its child, populated content configures delay/placement/size, valid element children receive forwarded accessibility props and merged classes, and text children render with a named trigger.

### `src/components/ui/types.ts`

- [x] Compile-time prop contracts: [`tests/ui/types.contract.ts`](ui/types.contract.ts) checks supported button variants, linked and div card shapes, input adornments/converters, and combobox metadata. `tests/package/type-contracts.test.ts` compiles the fixture with strict TypeScript and uses `@ts-expect-error` cases to prove missing anchor `href`, a native-only input size, and invalid metadata are rejected. Type declarations have no runtime behavior; run this contract test when their shape changes.

### `src/components/ui/variants.ts`

- [x] `flattenColorTypeGrid`: [`tests/ui/variants.test.ts`](ui/variants.test.ts) verifies the default and combined color-treatment keys through generated public form/action classes, including primary default, primary ghost, and secondary outline output. Its assertion-bearing case is mapped in `config/test-coverage.json`.

### Office document APIs

The file owns observable contract cases; private formatting and XML helpers are exercised through generated package readback instead of receiving shallow one-function tests.

| Source API | Evidence | Status |
| --- | --- | --- |
| `createWordTemplate`, `writeWordTemplate`, `editWordTemplate` | [`tests/documents/templates.test.ts`](documents/templates.test.ts): inspect DOCX headings, shaded tables, totals, XML-escaped replacement, package retention, and unmatched-text failure. The coverage map links the three APIs and nine private formatting/XML helpers to these readback assertions. | [x] |
| `createSpreadsheetTemplate`, `editSpreadsheetTemplate` | [`tests/documents/templates.test.ts`](documents/templates.test.ts): check worksheet names, title, formula, input cells, persisted edits, missing-sheet and empty-edit failures. | [x] |
| `createPresentationTemplate`, `applyPresentationBrand`, `editPresentationTemplate`, `replaceOfficeText` | [`tests/documents/templates.test.ts`](documents/templates.test.ts): open PPTX package, verify title and slide content, inspect applied theme color, restrict edits by package entry, and reject unmatched text. | [x] |
| `createDocumentBrand`, `randomDocumentHue` | [`tests/documents/templates.test.ts`](documents/templates.test.ts): deterministic hue, logos/fonts, modern and legacy color overrides, grayscale scales, and random-range boundaries. Both exported APIs and the private palette helpers are linked through assertion-bearing IDs in `config/test-coverage.json`. | [x] |
| `resolveDocumentTemplate` and package template assets | [`tests/package/exports.test.ts`](package/exports.test.ts): resolve every declared starter and verify every JavaScript package export loads. The resolver behavior is linked in `config/test-coverage.json`; this proves packaged starter paths exist, not their Office content. | [x] |

The Office suite currently does not assert every cell border, fill, font, placeholder, or error path for malformed OOXML. Add those cases when their user-visible contract changes; do not treat helper names or implementation line numbers as independent product behavior.

### `src/lib/cn.ts`

- [x] `cn`: [`tests/theme/utilities.test.ts`](theme/utilities.test.ts) covers conflicting utilities, conditional/object/array inputs, and empty/falsy values.
- [x] `transformChildrenToString`: the same suite covers strings, numbers, nested elements, empty elements, null/false nodes, zero, and bigint.
- [x] `appendChildText` and `childToString`: exercised through the exported conversion contract above; these private helpers are not tested directly.

### `src/lib/hue.ts`

- [x] All 15 retained runtime functions are marked in `config/test-coverage.json` and linked to assertion-bearing cases in [`tests/theme/hue-contract.test.ts`](./theme/hue-contract.test.ts). Cases cover normalized and explicit hues, invalid values, accent and gray scale generation, hue avoidance and cache options, inversion boundaries, all flattened CSS steps, server theme fallback, and document updates/events for numeric and grayscale hues.
- Lesson: the old alpha, Display-P3, contrast, and surface getters were private, unreachable from `colors()`, and had no repository callers. Remove unreachable private variants instead of keeping branches that cannot be asserted through the supported API. The retained contract is the public twelve-step light/dark RGB palette.

### `tests/theme/hue.test.ts`

- Test doubles and registration helpers are test implementation details, not product functions. Keep their assertions in the hue cases; do not add them to the production source coverage inventory or create tests that test the test harness.

## Document inventory

- [ ] [`.changeset/bright-documents-ship.md`](../.changeset/bright-documents-ship.md): Render, check links and examples, then review each factual claim and instruction against the current implementation.
- [ ] [`.changeset/repository-structure.md`](../.changeset/repository-structure.md): Render, check links and examples, then review each factual claim and instruction against the current implementation.
- [ ] [`.changeset/smooth-css-layers.md`](../.changeset/smooth-css-layers.md): Render, check links and examples, then review each factual claim and instruction against the current implementation.
- [ ] [`CHANGELOG.md`](../CHANGELOG.md): Render, check links and examples, then review each factual claim and instruction against the current implementation.
- [ ] [`README.md`](../README.md): Render, check links and examples, then review each factual claim and instruction against the current implementation.
- [ ] [`docs/README.md`](../docs/README.md): Render, check links and examples, then review each factual claim and instruction against the current implementation.
- [ ] [`.agents/skills/ui/SKILL.md`](../.agents/skills/ui/SKILL.md): Render, check links and examples, then review each factual claim and instruction against the current implementation.
- [ ] [`.agents/skills/terra-responsive/SKILL.md`](../.agents/skills/terra-responsive/SKILL.md): Render, check links and examples, then review each factual claim and instruction against the current implementation.
- [ ] [`.agents/skills/terra-styling-accessibility/SKILL.md`](../.agents/skills/terra-styling-accessibility/SKILL.md): Render, check links and examples, then review each factual claim and instruction against the current implementation.
- [ ] [`.agents/skills/ui-variants/SKILL.md`](../.agents/skills/ui-variants/SKILL.md): Render, check links and examples, then review each factual claim and instruction against the current implementation.
- [ ] [`docs/styling/0-repository-guide/0-installation.mdx`](../docs/styling/0-repository-guide/0-installation.mdx): Render, check links and examples, then review each factual claim and instruction against the current implementation.
- [ ] [`docs/styling/0-repository-guide/1-usage.mdx`](../docs/styling/0-repository-guide/1-usage.mdx): Render, check links and examples, then review each factual claim and instruction against the current implementation.
- [ ] [`docs/styling/0-repository-guide/2-development.mdx`](../docs/styling/0-repository-guide/2-development.mdx): Render, check links and examples, then review each factual claim and instruction against the current implementation.
- [ ] [`docs/styling/1-colouring/0-hue.mdx`](../docs/styling/1-colouring/0-hue.mdx): Render, check links and examples, then review each factual claim and instruction against the current implementation.
- [ ] [`docs/styling/1-colouring/1-variants.mdx`](../docs/styling/1-colouring/1-variants.mdx): Render, check links and examples, then review each factual claim and instruction against the current implementation.
- [ ] [`docs/styling/1-colouring/2-components.mdx`](../docs/styling/1-colouring/2-components.mdx): Render, check links and examples, then review each factual claim and instruction against the current implementation.
- [ ] [`docs/styling/2-documents/document-creation.mdx`](../docs/styling/2-documents/document-creation.mdx): Render, check links and examples, then review each factual claim and instruction against the current implementation.
- [ ] [`src/assets/fonts/README.md`](../src/assets/fonts/README.md): Render, check links and examples, then review each factual claim and instruction against the current implementation.
- [ ] [`src/assets/fonts/licenses/Inter-OFL-1.1.txt`](../src/assets/fonts/licenses/Inter-OFL-1.1.txt): Check encoding, content integrity, links, and the owning reader or renderer.
- [ ] [`src/assets/fonts/licenses/OFL-1.1.txt`](../src/assets/fonts/licenses/OFL-1.1.txt): Check encoding, content integrity, links, and the owning reader or renderer.
- [ ] [`src/documents/README.md`](../src/documents/README.md): Render, check links and examples, then review each factual claim and instruction against the current implementation.

## Configuration and other owned files

- [ ] `.changeset/config.json`: validate syntax or schema, exercise its owning tool, and check references to this file.
- [ ] `.github/workflows/check.yml`: validate syntax or schema, exercise its owning tool, and check references to this file.
- [ ] `.gitignore`: validate syntax or schema, exercise its owning tool, and check references to this file.
- [ ] `LICENSE`: validate syntax or schema, exercise its owning tool, and check references to this file.
- [ ] `config/husky/pre-commit`: validate syntax or schema, exercise its owning tool, and check references to this file.
- [ ] `config/knip.json`: validate syntax or schema, exercise its owning tool, and check references to this file.
- [ ] `config/package-lock.json`: validate syntax or schema, exercise its owning tool, and check references to this file.
- [ ] `config/package.json`: validate syntax or schema, exercise its owning tool, and check references to this file.
- [ ] `config/patches/@terra-symposium__docs@0.4.3.patch`: validate syntax or schema, exercise its owning tool, and check references to this file.
- [ ] `config/hygiene.json`: validate syntax or schema, exercise its owning tool, and check references to this file.
- [ ] `config/tests.json`: validate syntax or schema, exercise its owning tool, and check references to this file.
- [ ] `config/tsconfig.json`: validate syntax or schema, exercise its owning tool, and check references to this file.
- [ ] `.agents/skills/ui/agents/openai.yaml`: validate syntax or schema, exercise its owning tool, and check references to this file.
- [ ] `.agents/skills/ui-variants/agents/openai.yaml`: validate syntax or schema, exercise its owning tool, and check references to this file.
- [ ] `docs/styling/assets/reference-content.css`: validate syntax or schema, exercise its owning tool, and check references to this file.
- [ ] `package.json`: validate syntax or schema, exercise its owning tool, and check references to this file.
- [ ] `patches/@terra-symposium__docs@0.4.3.patch`: validate syntax or schema, exercise its owning tool, and check references to this file.
- [ ] `pnpm-lock.yaml`: validate syntax or schema, exercise its owning tool, and check references to this file.
- [ ] `pnpm-workspace.yaml`: validate syntax or schema, exercise its owning tool, and check references to this file.
- [ ] `src/assets/fonts/AUTHENTICSans-130.woff`: render or load this asset and inspect the visual or byte-level result.
- [ ] `src/assets/fonts/AUTHENTICSans-130.woff2`: render or load this asset and inspect the visual or byte-level result.
- [ ] `src/assets/fonts/AUTHENTICSans-150.woff`: render or load this asset and inspect the visual or byte-level result.
- [ ] `src/assets/fonts/AUTHENTICSans-150.woff2`: render or load this asset and inspect the visual or byte-level result.
- [ ] `src/assets/fonts/AUTHENTICSans-90.woff`: render or load this asset and inspect the visual or byte-level result.
- [ ] `src/assets/fonts/AUTHENTICSans-90.woff2`: render or load this asset and inspect the visual or byte-level result.
- [ ] `src/assets/fonts/Avara-Bold.woff`: render or load this asset and inspect the visual or byte-level result.
- [ ] `src/assets/fonts/Avara-Bold.woff2`: render or load this asset and inspect the visual or byte-level result.
- [ ] `src/assets/fonts/Avara-BoldItalic.woff`: render or load this asset and inspect the visual or byte-level result.
- [ ] `src/assets/fonts/Avara-BoldItalic.woff2`: render or load this asset and inspect the visual or byte-level result.
- [ ] `src/assets/fonts/InterVariable-Italic-latin-20260728.woff2`: render or load this asset and inspect the visual or byte-level result.
- [ ] `src/assets/fonts/InterVariable-latin-20260728.woff2`: render or load this asset and inspect the visual or byte-level result.
- [ ] `src/styles/effects.css`: validate syntax or schema, exercise its owning tool, and check references to this file.
- [ ] `src/styles/global.css`: validate syntax or schema, exercise its owning tool, and check references to this file.

Inventory: 533 function-like declarations, 20 documents, 34 other owned files, and 94 executable source files.

## Latest verification

- Latest full `pnpm test` (7 Dec 2026) built the package and passed 275/275 identities: UI 181 (13 browser cases), theme 40 (one browser case), documents 12, package 22, and tooling 20. All seven runner suites passed with no skipped or failed cases. The canonical workbook and PowerPoint are under `tests/results/`; stable merge state is stored in the workbook's hidden `_TestState` sheet, and legacy generic-browser identities were removed during the run.

## Repository-wide evidence gaps

- [x] Integrate stable `tests/results/report.xlsx` and `report.pptx` output. The Node JUnit adapter normalizes Playwright paths such as `ui/calendar-focus.spec.ts` to `tests/ui/calendar-focus.spec.ts`, resolves each test through manifest ownership, and replaces identities only for executed files; untouched same-domain and cross-domain rows survive partial runs. Stable identities and merge state live in the workbook’s hidden `_TestState` sheet. The UI browser runner lists every current UI spec in its replacement set so migrated generic-browser identities are removed on rerun. Browser runner suites are split by owning domain, with specs stored alongside their UI or theme tests.
- [x] Add browser projects for components whose behavior depends on hydration or keyboard/pointer interaction: [`tests/theme/variant-background.spec.ts`](theme/variant-background.spec.ts) exercises the real variants docs route and captures screenshot evidence; [`tests/ui/calendar-focus.spec.ts`](ui/calendar-focus.spec.ts) exercises the real Calendar focus effect through an env-gated test route that is absent from normal Docs builds. Responsive layout, additional browser engines, and broader Calendar keyboard navigation remain unverified.
- [ ] Replace the raw function-like count with reviewed mappings from material public/source behavior to assertion-bearing test IDs. Classify generated components, authored demos, private helpers covered by owners, and framework callbacks with reasons; keep actual uncovered contracts open.

### `src/components/ui/sheet.tsx`

- [x] [`tests/ui/sheet.test.tsx`](ui/sheet.test.tsx) covers all six declarations in this source file: portal/overlay/content composition and close affordance, plus accessible title/description and header/footer wrappers. Radix root and trigger are inspected as React elements; calling Radix component functions directly is invalid because they use hooks. The focused suite passes 3/3; refresh the full suite ledger after this addition.
