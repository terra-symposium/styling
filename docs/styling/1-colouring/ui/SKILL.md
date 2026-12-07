---
name: ui
description: Review Terra UI clarity, accessibility, and responsiveness.
metadata:
  related-files:
    - src/components/forms.tsx
    - src/components/ui/variants.ts
skill: true
---

# UI

Use this skill for interface design, styling, interaction, and responsive review.

## Workflow

1. Read [Terra design language](references/terra-design-language.md) before designing any Terra surface or artifact. Inspect owning components, routes, and shared patterns.
2. Preserve the product's design language unless redesign is requested.
3. Build hierarchy with layout, spacing, size, weight, and contrast.
4. Use semantic controls and accessible names. Preserve keyboard order and visible focus.
5. Check states, breakpoints, overflow, clipping, and content density.
6. Verify the actual route in a browser when visual behavior matters. For Office templates, render every page or slide and check the file in a compatible editor.

## Prefer shared components and concise styling

Inspect the existing component API before creating custom markup or CSS for a familiar pattern. Reuse established components such as `Avatar` and `AvatarFallback`
for initials, and select their existing size or variant. Terra components already supply their visual styling: do not add `className` utilities for typography,
color, background, border, radius, padding, or other appearance their API already owns. Use `className` on a Terra component only for necessary outer layout or
geometry that has no component prop. Put local layout and product-specific presentation utilities on native elements. Keep custom CSS only for a requirement the
shared API and utilities cannot express.

Before completing work on a feature, audit the entire touched scope. Inventory every Terra component `className` and every feature-specific CSS selector, inspect the
component APIs, remove redundant classes (including single-use classes), and delete the CSS that becomes unused. Check all views, dialogs, empty/error states, and
responsive rules rather than stopping at the reported example. Retain a local class only for necessary native-element layout, responsive geometry, a genuine
interaction state, or an integration contract that cannot be stated inline. Search the scope again for stale selectors and verify that no equivalent styling remains
duplicated on Terra components.

## Forms

Use exactly one `MappedFormFields` instance for each complete form. Treat the form's user task and state boundary as the unit, not the number of visual sections, wrapper elements, dialogs, or conditional branches. Inventory every editable value in that form, then put every field into the one instance's `fields` array or `data.groups`. Do this when authoring new forms and when editing an existing form; do not leave an obvious opportunity for a later pass.

### Decide what belongs to one form

- Fields belong together when they edit one record or draft and are saved, submitted, or managed as one coherent task. A shared `<form>` is strong evidence, but a frameworkless editor can still have one logical form boundary.
- Include fields across visual groups, accordions, tab panels, responsive layouts, and conditional sections when they belong to the same task. Their visibility does not create a new form.
- Include custom inputs, selects, textareas, checkboxes, radios, sliders, and other editable controls. A control does not become exempt because it has specialized markup, its own wrapper, a custom callback, or a hidden accessible label.
- Include a read-only `display` field when it is part of the same labelled field layout. Do not treat section headings, help text, or action buttons as fields just to put all dialog content inside the mapper.
- Keep submit, cancel, reset, navigation, and secondary action buttons outside the `fields` array unless a button is itself an editable form control. Keep explanatory content outside the field list unless it is part of a field's label, description, helper, or custom control.
- Use separate instances only for genuinely separate forms with independent state or submit/save boundaries, or for standalone controls that are not fields in a form. Record the boundary in code structure; do not split one form merely to obtain a different spacing or grid.

### Choose `fields` or `data.groups`

- Use `fields={[...]}` for a flat form. Put fields in the same order as their keyboard and reading order.
- Use `data={{ groups: [...] }}` for titled or independently laid out sections of the same form. Each group still contributes to the one `MappedFormFields` instance. Use a group's `layout`, `grid`, and styling properties to arrange that section; do not make another instance for it.
- `data` takes precedence over `fields` when both are supplied. Choose one representation so a reader can see the form's complete field inventory in one place.
- For optional or mode-dependent controls, compose one array with conditional spreads. Keep mutually exclusive fields in the same array expression so the instance remains singular. Extract a typed field array when the conditional becomes hard to read.
- Use `layout="contents"` when the surrounding component already owns the geometry and the mapped component's grid wrapper would add an unwanted layout layer. Set per-field `className` only when an individual field needs its own layout.

```tsx
<MappedFormFields
  fields={[
    {
      type: "input",
      name: "title",
      label: "Title",
      value: title,
      onValueChange: setTitle,
    },
    {
      type: "textarea",
      name: "description",
      label: "Description",
      value: description,
      onValueChange: setDescription,
    },
    ...(advanced
      ? [
          {
            type: "select" as const,
            name: "visibility",
            label: "Visibility",
            options,
            value: visibility,
            onValueChange: setVisibility,
          },
        ]
      : []),
  ]}
/>
```

For titled sections, keep the same one-instance rule:

```tsx
<MappedFormFields
  data={{
    groups: [
      { title: "Organisation", fields: organisationFields },
      { title: "Access", fields: accessFields, layout: "inline" },
    ],
  }}
/>
```

### Prefer mapped field types; preserve custom controls

- Use the built-in field types (`input`, `select`, `textarea`, `checkbox`, `radio`, `slider`, or `display`) when their value and callback contract covers the control. Put labels, names, IDs, descriptions, errors, required state, disabled state, options, and values in the field object so the shared field layout can render them consistently.
- Use a field's `control` for a specialized existing control, a React Hook Form registration, a ref, a compound widget, or an input with unusual markup/behavior that the built-in mapping cannot express. The field still belongs in the same `MappedFormFields` instance.
- A custom `control` is rendered as supplied; `MappedFormControl` does not inject its computed `id`, `aria-*`, disabled state, or class names into that node. Pass those props explicitly to the custom control. This includes `id`, `aria-label` or `aria-labelledby`, `aria-describedby` when the field has description/error feedback, `aria-invalid`, and `disabled`. Set the field object's `id` to the same value so the mapped `<Label htmlFor>` is associated with a labelable control. For compound controls that are not labelable by HTML (such as a group root), connect the label with `aria-labelledby`. Preserve refs, validation wiring, event behavior, hydration attributes, and any visually necessary markup.
- Do not pair a mapped label with a custom input whose `id` is missing or different. Do not add a second visible label inside the control. For a visually hidden but accessible label, use `labelClassName="sr-only"` and keep the label text in the field object.
- When one field's custom rendering includes related display markup (for example, an editable title input that becomes a visible heading in read mode), keep that markup with that field's custom control. Do not split the input and its read-only display into separate mapped instances.
- Field-level `className` styles the field layout wrapper. For a supplied custom `control`, style the actual control element directly; `controlClassName` is not automatically applied to the custom node.
- `MappedFormFields` adds a field-layout wrapper around each control. Check the resulting DOM and spacing before removing surrounding markup: `layout="contents"` affects only the overall field-grid wrapper, while `fieldClassName` and each field's `className` affect field wrappers. Keep a wrapper only when it has a real layout, event, accessibility, or styling responsibility that cannot move to the mapped layout.

```tsx
<MappedFormFields
  layout="contents"
  fields={[
    {
      id: "docs-title",
      label: "Title",
      labelClassName: "sr-only",
      className: "gap-0",
      control: (
        <>
          <Input
            id="docs-title"
            value={draft.title}
            onChange={(event) => updateTitle(event.currentTarget.value)}
          />
          {!editable && <h1>{draft.title}</h1>}
        </>
      ),
    },
    {
      id: "docs-description",
      label: "Description",
      labelClassName: "sr-only",
      className: "gap-0",
      control: (
        <Textarea
          id="docs-description"
          value={draft.description}
          onChange={(event) => updateDescription(event.currentTarget.value)}
        />
      ),
    },
  ]}
/>
```

### Audit existing forms completely

For each form, inspect the opening form/dialog/editor boundary through its submit or save actions, including conditional branches and fields that appear far apart in the file. Compare every control against the mapped field definitions. Check for:

1. More than one `MappedFormFields` instance inside the same form or task.
2. Raw `Input`, `Textarea`, `Select`, checkbox, radio, or other editable control beside a mapped instance that belongs to the same form.
3. Labels and controls split into separate wrappers, or labels that are not connected to the actual custom control ID.
4. Repeated field layout wrappers that only exist because fields were split across instances.
5. Conditional branches that render different mapped instances instead of conditionally composing fields/groups within one instance.
6. Custom fields whose callbacks, refs, validation, disabled state, focus behavior, or read-only display would be lost by a mechanical conversion.

Then consolidate the form to one instance while retaining field order, keyboard order, labels, errors, conditional visibility, field-specific layout, validation, refs, state updates, and save behavior. Review the rendered UI when layout or accessibility may change. Do not claim completion after searching only for existing `MappedFormFields` calls: inspect the raw controls and form boundaries too.

### Valid separate instances

Separate instances are correct when the controls are actually separate forms—for example, two independently submitted forms in one dialog—or when an isolated control such as a toolbar search input is not part of the edited record. Verify the independent task/state boundary before retaining multiple instances. Distinct visual sections, separate wrapper `<div>` elements, or conditional rendering alone are not sufficient reasons to split a form.

These are not automatically form fields: a hidden native file input that launches an upload handler, a search box that only filters a result list, a rich-text/editor canvas with its own editing lifecycle, a navigation selector, or a toolbar command selector. Keep those controls in their owning interaction. A visible input in a dialog is still a form field when it edits the record or supplies the value submitted by that dialog; do not call a data field “search” to avoid mapping it. Keep actions such as upload, create, restore, save, reset, and cancel outside the field array.

### Consolidate split instances

This is an incomplete form: visual wrappers have caused two instances to represent one title-and-description task.

```tsx
<div>
  <MappedFormFields fields={[{ type: 'input', name: 'title', label: 'Title', value: title }]} />
</div>
<div>
  <MappedFormFields fields={[{ type: 'textarea', name: 'description', label: 'Description', value: description }]} />
</div>
```

Keep both fields in one instance. Put layout on the mapped instance or individual field definitions, and use `layout="contents"` when an extra grid wrapper would interfere with the surrounding page layout:

```tsx
<MappedFormFields
  layout="contents"
  fields={[
    { type: "input", name: "title", label: "Title", value: title },
    {
      type: "textarea",
      name: "description",
      label: "Description",
      value: description,
    },
  ]}
/>
```

Do not split one instance merely because a field is rendered in another component. Pass the field definitions down, or let the owning component provide a custom `control` inside the single instance at the form owner. Do not create nested `MappedFormFields` components or multiple calls in mutually exclusive branches for the same form.

For Styling browser evidence follow [accessibility](references/browser-accessibility.md). For responsive layout changes, screenshot-led audits, and mobile review follow [responsive layout](references/responsive-layout.md). Identify the actual route, owning components, viewport matrix, and browser evidence before claiming visual completion; source checks alone cannot establish rendered geometry.

## Report

State the route, viewport, evidence, checks, and gaps. Separate browser evidence from source checks.

# UI Variants

## Trigger

Use this skill when adding, reviewing, consolidating, or migrating shared styles under `src/components/ui/`, especially when the request mentions repeated variants, shared primitives, color/type matrices, or localizing one-off variants.

## Purpose

The goal is a small set of understandable contracts that components compose. Follow the [Terra design language](../ui/references/terra-design-language.md) for font roles, hue-derived palette roles, contrast, and composition; this skill governs the typed component variant contract.

A component should obtain shared palette and state behavior from the primitive family that owns those decisions, while retaining its own dimensions, slot layout, and interaction behavior.

At consumers, express the palette-and-treatment choice as the component's canonical `variant` prop inline (for example, `variant='secondary-outline'`).

The matrix is a typed component contract, not a call-site object of utility strings. Prefer named component props for repeated presentation.

Reserve `className` for layout or genuine one-off geometry not owned by the component; do not make routine callers reconstruct the component's visual API with long utility lists.

## Boundaries

- Treat `src/components/ui/types.ts`, `src/components/ui/variants.ts`, UI source files, and `tests/components/ui/variants.test.ts` as one contract. Update all relevant parts together.
- Preserve the user's working tree. Inspect branch, status, existing diffs, and recent commits before editing. Do not reset or overwrite pre-existing changes.
- Keep work local unless the user explicitly asks for a push, deploy, or external write. Commit only when the user asks or has already authorized committing.
- Do not install missing dependencies merely to run a check. If a tool offers an interactive package install, stop that command and choose an available repository check; report any validation that could not run.
- Do not invent a visual rule from class-name similarity alone. Compare existing component behavior and selectors first.

## Contract model

The shared axes live in `src/components/ui/types.ts`:

- `UiSize` is `xs | sm | md | lg | xl`.
- `UiColor` is `primary | secondary | gray | destructive | success | caution`.
- `UiType` is `default | outline | ghost | tonal | saturated | underline | glass`; button links use the underline treatment.
- A plain color key remains a compatibility alias for the saturated treatment. Name button matrix entries `color-saturated`; `primary-saturated` keeps its distinct medium-size styling. Card and other component defaults are separate contracts.
- Each family gets a narrower type: actions exclude surface-only treatments, surfaces exclude action-only underline, and form controls expose only treatments that make sense for fields.
- Cards accept explicit color/treatment combinations without a `default` treatment; their default variant is `primary-tonal`.
- `UiSize` shares the scale keys, not a universal set of pixel dimensions. Preserve geometry appropriate to buttons, fields, cards, tooltips, and menus.

The canonical shared families in `variants.ts` are:

1. Action and toggle color/treatment matrices.
2. Surface color/treatment matrix and semantic feedback surface values.
3. Form-control color/treatment matrix, size, focus, invalid, and disabled behavior.
4. Text tone, size, and weight; label typography and alignment.
5. Focus-visible and disabled selector helpers; the interactive-control composition.
6. Neutral overlay surface, shared motion, and Radix side positioning.
7. Menu item variant, highlight, and indicator contracts shared by dropdown and context menus.

A contract belongs in `variants.ts` only when multiple UI components actually consume it. Keep one-consumer variants in the component file. Examples include badge-only tones, button-group orientation, select-item padding, tooltip dimensions, and an auth input pattern.

## Workflow

### 1. Establish repository state

1. Confirm the repository root and branch. Read applicable `AGENTS.md` files and the current `variants.ts`/types documentation.
2. Run `git status --short`, `git diff --stat`, and inspect relevant diffs. Record which changes predate the task.
3. Fetch/pull only as requested. If a merge is needed, first commit the working changes only when authorized, then integrate the intended upstream branch and resolve conflicts by understanding both sides. Preserve meaningful local and incoming behavior; never select one side wholesale without review.
4. After a merge, re-run the inventory. Upstream may have deleted components or changed consumers and test expectations.

### 2. Inventory repetition and ownership

Search both definitions and consumers. Start with commands like:

```sh
rg -n "export const .*VARIANTS|export const .*_VARIANTS|cva\\(" src/components/ui
rg -n "from ['\"](@ui/variants|@components/ui/variants|\./variants)['\"]|VARIANTS\(" src
rg -n "border-(primary|secondary|gray|red)|bg-(primary|secondary|gray|red)|text-(primary|secondary|gray|red)" src/components/ui
rg -n "UiSize|Size|variant\\??:" src/components/ui src/components/ui/types.ts
```

For each repeated block:

- Identify the element and slot where it is applied.
- Compare normal, hover, selected, invalid, focus-visible, disabled, dark-mode, and print states.
- Separate palette/treatment from width, height, padding, radius, placement, typography role, and animation.
- Count component consumers. If only one component needs a complete style choice, keep it local even if its classes resemble a shared primitive.
- Check type imports and runtime imports, including indirect consumers in wrappers and app pages.

Do not replace every repeated token mechanically. The same `bg-*` class can encode different contrast, interaction, or surface semantics.

### 3. Define matrix types before class grids

In `types.ts`, document the shared axes and create family-specific unions with template-literal keys. Use a type shape such as:

```ts
type FamilyVariant = UiColor | `${UiColor}-${AllowedUiType}`;
```

Use `Exclude`/`Extract` so invalid combinations fail at compile time. Keep feedback status types separate from `UiColor`. Keep local props, such as a badge's editorial tone or select's compatibility `default`, explicit and narrow.

When a component exposes legacy names, keep aliases at its existing API boundary and map them to canonical matrix keys. Avoid repeating utility classes in alias entries.

### 4. Build shared contracts once

In `variants.ts`:

- Keep each color/treatment grid explicit and complete for its family.
- Flatten the grid into canonical keys such as `secondary-outline` and `destructive-tonal`.
- Store Tailwind class names as complete static strings; do not construct class fragments from color names at runtime.
- Reference canonical values from compatibility aliases.
- Put shared state, typography, overlay, and menu primitives in named, documented sections.
- Compose `FOCUS_VISIBLE_VARIANTS`, `DISABLED_STATE_VARIANTS`, and `INTERACTIVE_CONTROL_VARIANTS` where their selector semantics match.
- Keep `OVERLAY_SURFACE_VARIANTS`, `OVERLAY_MOTION_VARIANTS`, and `RADIX_SIDE_POSITION_VARIANTS` separate so an overlay can reuse only what it needs.
- Avoid exporting implementation helpers or values consumed by just one component.

Use `UiSize` for the five shared keys in every family. A family's size map may use different dimensions. Keep button-only `icon`, `icon-sm`, `icon-xs`, and `icon-lg` values in the action contract; do not force them onto fields or surfaces.

### 5. Migrate components without changing their role

For each consumer, compose the shared palette/state contract with local geometry. Preserve:

- DOM and Radix structure, refs, props, labels, keyboard support, and ARIA state;
- padding, height, width, radius, positioning, responsive rules, and slot relationships;
- action loading/icon behavior, selected state, invalid state, disabled state, and focus styling;
- existing aliases that callers still use;
- semantic feedback distinctions, including appropriate light and dark colors.

If the shared class must differ for one component (for example an input's transparent ghost geometry), keep that narrow adjustment local instead of weakening the family contract. Normalize to the canonical family key first, then apply the local geometry class.

Move any one-consumer export into the component that owns it and update all imports/types. Do not leave a deprecated re-export in `variants.ts` unless a documented external API needs it.

### 6. Test and document the ownership boundary

Update the targeted UI variant-consumer test to check:

- every documented valid color/treatment/size combination produces non-empty classes;
- unsupported family combinations are absent from the typed contract;
- all five `UiSize` keys are accepted;
- all four button icon sizes and necessary compatibility aliases still generate classes;
- semantic feedback values retain their tone;
- shared contracts have multiple UI consumers;
- one-consumer contracts are local and are not exported from `variants.ts`.

Update the owning component or package documentation whenever the matrix, family boundaries, aliases, or shared export consumers change. Keep type comments and documentation terminology aligned. Organize examples so valid combinations and ownership boundaries are easy to scan. Show consumers selecting the canonical variant prop instead of repeating raw presentation classes.

### 7. Validate and report

Run the narrowest useful checks first, then strict types and repository checks available without changing dependencies. At minimum, run the targeted variant test, the repository TypeScript check (`pnpm exec tsc6 -p config/tsconfig.json --noEmit`), and `git diff --check` when those commands are available. Do not claim a check passed if it was skipped, prompted for a dependency install, or returned only partial diagnostics.

Review the final diff for unintended geometry changes, duplicate classes, missing import updates, stale exports, inaccessible controls, and type widening. Report changed contract families, local variants moved, validation results, merge/conflict outcome if applicable, and any remaining limitation.

## Common failure modes

- Treating a repeated color word as proof that two entire class blocks are equivalent.
- Mixing `success`, `warning`, or `error` into `UiColor` instead of using semantic surface states.
- Creating the full cartesian product for a family when some treatments make no sense there.
- Sharing one dimension table across components whose geometry differs.
- Leaving dynamic Tailwind class construction that the scanner cannot discover.
- Widening component props to `string` after generating a matrix with `Object.fromEntries`.
- Moving a helper to the shared file when it still has only one real UI consumer.
- Removing a compatibility alias without searching all callers and type-only imports.
- Running broad refactors after a pull without rechecking whether upstream removed or changed consumers.
- Claiming a strict typecheck based on a command that only printed an install prompt or warnings.
