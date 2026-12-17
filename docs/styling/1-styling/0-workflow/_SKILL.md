---
name: ui
description: Review Terra UI clarity, accessibility, and responsiveness.
metadata:
  related-files:
    - src/components/forms.tsx
    - src/components/field.tsx
    - src/components/ui/types.ts
    - src/components/ui/variants.ts
skill: true
---

## Review

Read the [design language reference](/styling/1-styling/0-workflow/references/terra-design-language/) and inspect the owning route, components, and established patterns. Preserve the product's visual language unless a redesign is requested.

1. Establish the task, content order, and interaction states.
2. Use layout, spacing, size, weight, and contrast to clarify hierarchy.
3. Preserve semantic controls, names, keyboard order, and visible focus.
4. Check loading, empty, error, selected, disabled, and related states.
5. Check breakpoints, overflow, clipping, and content density.
6. Verify the rendered route in a browser when appearance matters.
7. Render every Office page or slide and inspect it in a compatible editor.

## Components

Inspect the public API before creating custom markup or CSS for a familiar pattern. Reuse established components such as `Avatar` and `AvatarFallback`, with documented sizes and variants. Use supported layout APIs; do not recreate component styling through caller overrides.

Terra components own their presentation. Do not pass `className`, `fieldClassName`, `controlClassName`, or `labelClassName` to components such as `MappedFormFields`. Put layout on native wrappers and accessibility utilities on native children. Keep custom CSS only when the API and native utilities cannot express the requirement.

Before finishing, inspect every touched view, dialog, empty/error state, and responsive rule. Inventory component styling props and feature selectors, remove only unsupported overrides, delete superseded CSS, then search again for stale props and selectors.

## Forms

Use one `MappedFormFields` instance for each complete form task. Group by shared record and save boundary, not visual sections, wrappers, tabs, accordions, or conditional visibility. Inventory every editable value before changing the form.

| Form content | Rule |
| --- | --- |
| Editable controls | Include custom inputs, selects, textareas, checkboxes, radios, sliders, and visually hidden fields that edit or submit data. |
| Read-only display | Include `display` only when it belongs to the same labelled field layout. |
| Help and actions | Keep headings, general help, submit, cancel, reset, navigation, and secondary actions outside the field list. |
| Separate instances | Use only for independent tasks, separate save boundaries, or standalone controls. |

Use `fields` for a flat form and `data.groups` for titled or differently laid out sections. Choose one representation; `data` takes precedence if both are supplied. Keep fields in reading and keyboard order. Compose optional fields with conditional spreads in the same array; extract a typed array if that becomes hard to read.

Use a custom `control` for specialized widgets, registrations, refs, compound controls, or unusual behavior. It receives no computed ID, ARIA, disabled state, or classes. Pass required props explicitly and match the field ID to the labelable control ID. For compound controls, connect the label with `aria-labelledby`. Preserve refs, validation, events, hydration attributes, and read-only display behavior.

Use `layout="contents"` when a native parent owns geometry. `MappedFormFields` still wraps individual fields, so inspect the rendered structure before adding wrappers. Put remaining geometry on native elements; do not style the Terra field component.

When auditing an existing form, inspect its full form, dialog, or editor boundary through its save actions. Compare all editable controls with the mapper and check for split instances, raw controls beside the mapper, disconnected labels, conditional duplicate instances, and behavior lost in custom controls. Retain separate instances only when the tasks or state boundaries are genuinely independent. Upload triggers, filters, editor canvases, navigation selectors, and toolbar commands are not automatically form fields.

```tsx
<MappedFormFields
  fields={[
    { type: "input", name: "title", value: title, onValueChange: setTitle },
    { type: "textarea", name: "description", value: description, onValueChange: setDescription },
    ...(advanced
      ? [{ type: "select" as const, name: "visibility", options, value: visibility, onValueChange: setVisibility }]
      : []),
  ]}
/>
```

## Variants

Use typed shared contracts for repeated palette and state behavior. At call sites, select a canonical `variant` inline, such as `variant="secondary-outline"`; do not pass utility-string matrices or styling overrides to Terra components. Keep dimensions, slots, and interactions with the component that owns them.

### Axes and families

The shared axes in `src/components/ui/types.ts` are `UiSize` (`xs`, `sm`, `md`, `lg`, `xl`), `UiColor` (`primary`, `secondary`, `gray`, `destructive`, `success`, `caution`), and `UiType` (`default`, `outline`, `ghost`, `tonal`, `saturated`, `underline`, `glass`). Button links use `underline`; plain color keys remain saturated aliases. Cards omit `default` and default to `primary-tonal`.

Use narrower family types so unsupported combinations fail at compile time. Action families exclude surface-only treatments; surfaces exclude `underline`; form controls expose only useful treatments. Share size keys, not dimensions. Keep semantic feedback separate from `UiColor`.

| Shared family | Contract |
| --- | --- |
| Actions and toggles | Color/treatment matrix. |
| Surfaces | Color/treatment matrix and semantic feedback. |
| Form controls | Color, treatment, size, focus, invalid, and disabled states. |
| Text and labels | Tone, size, weight, and alignment. |
| Focus and disabled | Shared selectors and interactive-control composition. |
| Overlays | Neutral surface, motion, and Radix side positioning. |
| Menus | Item variants, highlights, and shared indicators. |

### Define and compose

Search definitions and consumers before sharing styles. Compare normal, hover, selected, invalid, focus-visible, disabled, dark, and print states. Separate palette and treatment from geometry, typography, placement, and motion. Class-name similarity alone does not prove equivalent behavior.

Add a contract to `variants.ts` only when multiple UI components use it. Keep one-consumer styles local, including badge tones, button-group orientation, select-item padding, tooltip dimensions, and auth-input patterns. Keep each shared matrix explicit and complete, use full static Tailwind strings, and point aliases to canonical values rather than duplicating classes.

Use `Exclude` and `Extract` or template-literal keys to constrain valid combinations. Keep compatibility aliases at the existing API boundary. Compose shared palette/state contracts with local geometry; keep a narrow adjustment local when one component behaves differently. Preserve DOM/Radix structure, refs, labels, keyboard and ARIA behavior, dimensions, responsive rules, loading/selection/invalid/disabled states, and semantic feedback in light and dark themes.

### Migrate and check

Search type and runtime imports, including wrappers and application consumers. Move one-consumer exports into their owning component and update callers. Retain deprecated re-exports only for documented external APIs. Update the owning docs when matrices, family boundaries, aliases, or consumers change.

Variant changes follow this order:

<Nodes
  nodes={`[
    {"id":"inventory","type":"origin","data":{"title":"Inventory consumers"}},
    {"id":"contract","type":"process","data":{"title":"Define the family contract"}},
    {"id":"migrate","type":"process","data":{"title":"Migrate callers"}},
    {"id":"verify","type":"terminator","data":{"title":"Verify types and states"}}
  ]`}
  edges={`[
    {"id":"inventory-contract","source":"inventory","target":"contract"},
    {"id":"contract-migrate","source":"contract","target":"migrate"},
    {"id":"migrate-verify","source":"migrate","target":"verify"}
  ]`}
/>

For a variant change, verify every supported combination, all five sizes, button icon sizes and aliases, semantic feedback, and the type rejection of unsupported combinations. Confirm shared contracts have multiple consumers and one-use contracts remain local. Review for duplicate classes, dynamic Tailwind fragments, widened `string` props, stale exports, missing imports, and accessibility regressions.

## Verify

For browser evidence, follow [accessibility](/styling/1-styling/0-workflow/references/browser-accessibility/) and [responsive layout](/styling/1-styling/0-workflow/references/responsive-layout/). Record the actual route, owning components, viewports, and evidence before claiming visual completion; source checks cannot establish rendered geometry.

Run the narrowest relevant checks first. For variant contract changes, run the focused variant test and strict types when available. Do not install missing dependencies just to run checks or report partial diagnostics as a pass.

Report the route, viewports, evidence, checks, and gaps. Separate browser evidence from source checks.
