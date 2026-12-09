/**
 * tests/ui/forms.test.ts
 */
/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

// TEST RUNNER
import test from "node:test";

// SOURCE UNDER TEST
import {
  ConfirmationActions,
  formLayoutClassName,
  FormFieldLayout,
  MappedFormControl,
  MappedFormFieldError,
  MappedFormFields,
} from "../../src/components/forms.tsx";

/*//////////////////////////////////////////////////
TESTS
//////////////////////////////////////////////////*/

test.describe("mapped checkbox field accessibility", () => {
  mappedCheckboxAccessibility();
});

// @terra-test-id styling.components.forms.fields.titled-grid
test("mapped fields render a titled group with caller-provided grid classes", () =>
  assert.doesNotThrow(mappedFieldsRenderTitledGrid));
// @terra-test-id styling.components.forms.fields.groups
test("mapped fields render several titled groups from one data object", () =>
  assert.doesNotThrow(mappedFieldsRenderGroupsFromOneDataObject));
// @terra-test-id styling.components.forms.radio-options
test("mapped radio options link labels and preserve selected and disabled states", () =>
  assert.doesNotThrow(mappedRadioOptionsKeepStateAndLabelLinks));
// @terra-test-id styling.components.forms.layouts
test("form layout presets map to their documented layout classes", () =>
  assert.doesNotThrow(formLayoutsResolveToClasses));
// @terra-test-id styling.components.forms.field-layout
test("field layout associates label, description, and error in both orientations", () =>
  assert.doesNotThrow(fieldLayoutAssociatesFeedback));
// @terra-test-id styling.components.forms.field-error
test("mapped field error is omitted when empty and linked when present", () =>
  assert.doesNotThrow(mappedFieldErrorHasOptionalLinkedAlert));
// @terra-test-id styling.components.forms.input-accessibility
test("mapped input control forwards its value and accessibility props", () =>
  assert.doesNotThrow(mappedInputForwardsAccessibilityProps));
// @terra-test-id styling.components.forms.control-changes
test("mapped input, textarea, slider, and checkbox controls forward values", () =>
  assert.doesNotThrow(mappedControlsForwardChanges));
// @terra-test-id styling.components.forms.confirmation-actions
test("confirmation actions render busy and disabled states and preserve callbacks", () =>
  assert.doesNotThrow(confirmationActionsExposeStatesAndCallbacks));

function formLayoutsResolveToClasses(): void {
  assert.equal(formLayoutClassName("stacked"), "grid gap-4");
  assert.equal(formLayoutClassName("compact"), "grid gap-2");
  assert.equal(formLayoutClassName("spacious"), "grid gap-5");
  assert.equal(formLayoutClassName("two-column"), "grid gap-5 md:grid-cols-2");
  assert.equal(
    formLayoutClassName("two-column-sm"),
    "grid gap-5 sm:grid-cols-2",
  );
  assert.equal(
    formLayoutClassName("two-column-compact-sm"),
    "grid gap-2 sm:grid-cols-2",
  );
  assert.equal(
    formLayoutClassName("three-column"),
    "grid gap-4 md:grid-cols-2 xl:grid-cols-3",
  );
  assert.equal(
    formLayoutClassName("four-column"),
    "grid gap-5 md:grid-cols-2 xl:grid-cols-4",
  );
  assert.equal(
    formLayoutClassName("four-column-sm"),
    "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
  );
  assert.equal(formLayoutClassName("inline"), "flex flex-wrap items-end gap-3");
  assert.equal(formLayoutClassName("contents"), "contents");
}

function fieldLayoutAssociatesFeedback(): void {
  for (const orientation of ["vertical", "horizontal"] as const) {
    const markup = renderToStaticMarkup(
      React.createElement(FormFieldLayout, {
        label: "Email",
        htmlFor: "email",
        required: true,
        orientation,
        description: "Used for account updates.",
        error: "Enter a valid email.",
        children: React.createElement("input", { id: "email" }),
      }),
    );
    assert.match(
      markup,
      /<label[^>]*for="email"[^>]*>Email[\s\S]*<span aria-hidden="true"[^>]*>\*<\/span><span class="sr-only"> \(required\)<\/span>/,
    );
    assert.match(markup, /id="email-description"/);
    assert.match(
      markup,
      /id="email-error"[^>]*role="alert"[^>]*aria-live="polite"/,
    );
  }
}

function mappedFieldErrorHasOptionalLinkedAlert(): void {
  const empty = renderToStaticMarkup(
    React.createElement(MappedFormFieldError, {
      field: { type: "input", label: "Email", name: "email" },
    }),
  );
  const error = renderToStaticMarkup(
    React.createElement(MappedFormFieldError, {
      field: {
        type: "input",
        label: "Email",
        name: "email",
        error: "Required.",
      },
    }),
  );
  const idError = renderToStaticMarkup(
    React.createElement(MappedFormFieldError, {
      field: {
        type: "input",
        label: "Email",
        id: "email-id",
        error: "Invalid.",
      },
    }),
  );
  assert.equal(empty, "");
  assert.match(
    error,
    /id="email-error" role="alert" aria-live="polite"[^>]*>Required\.<\/p>/,
  );
  assert.match(idError, /id="email-id-error"/);
}

function mappedInputForwardsAccessibilityProps(): void {
  const markup = renderToStaticMarkup(
    React.createElement(MappedFormControl, {
      field: {
        type: "input",
        label: "Email",
        name: "email",
        description: "Account email.",
        error: "Required.",
        ariaLabel: "Account email",
        value: "a@example.com",
      },
    }),
  );
  assert.match(markup, /id="email"/);
  assert.match(markup, /aria-label="Account email"/);
  assert.match(markup, /aria-describedby="email-description email-error"/);
  assert.match(markup, /aria-invalid="true"/);
  assert.match(markup, /value="a@example\.com"/);
}

function mappedControlsForwardChanges(): void {
  const inputValues: string[] = [];
  const input = MappedFormControl({
    field: {
      type: "input",
      label: "Name",
      onValueChange: (value) => inputValues.push(value),
    },
  }) as React.ReactElement<{
    onChange?: (event: { currentTarget: { value: string } }) => void;
  }>;
  input.props.onChange?.({ currentTarget: { value: "Ada" } });
  assert.deepEqual(inputValues, ["Ada"]);

  const textareaValues: string[] = [];
  const textarea = MappedFormControl({
    field: {
      type: "textarea",
      label: "Notes",
      onValueChange: (value) => textareaValues.push(value),
    },
  }) as React.ReactElement<{
    onChange?: (event: { currentTarget: { value: string } }) => void;
  }>;
  textarea.props.onChange?.({ currentTarget: { value: "hello" } });
  assert.deepEqual(textareaValues, ["hello"]);

  const sliderValues: number[] = [];
  const slider = MappedFormControl({
    field: {
      type: "slider",
      label: "Volume",
      onValueChange: (value) => sliderValues.push(value),
    },
  }) as React.ReactElement<{
    onValueChange?: (values: number[]) => void;
  }>;
  slider.props.onValueChange?.([]);
  slider.props.onValueChange?.([7, 9]);
  assert.deepEqual(sliderValues, [7]);

  const checkboxValues: boolean[] = [];
  const checkbox = MappedFormControl({
    field: {
      type: "checkbox",
      label: "Enabled",
      onCheckedChange: (value) => checkboxValues.push(value),
    },
  }) as React.ReactElement<{
    onCheckedChange?: (value: boolean | "indeterminate") => void;
  }>;
  checkbox.props.onCheckedChange?.("indeterminate");
  checkbox.props.onCheckedChange?.(true);
  assert.deepEqual(checkboxValues, [false, true]);
}

function confirmationActionsExposeStatesAndCallbacks(): void {
  let cancelled = 0;
  let confirmed = 0;
  const element = ConfirmationActions({
    onCancel: () => cancelled++,
    onConfirm: () => confirmed++,
    busy: true,
    cancelLabel: "Back",
    confirmLabel: "Apply",
    busyLabel: "Applying…",
    confirmDisabled: true,
  });
  const markup = renderToStaticMarkup(element);
  assert.match(markup, />Back<\/button>/);
  assert.match(markup, />Applying…<\/button>/);
  assert.match(markup, /disabled=""/);
  const [cancel, confirm] = React.Children.toArray(
    element.props.children,
  ) as React.ReactElement<{ onClick?: () => void }>[];
  cancel.props.onClick?.();
  confirm.props.onClick?.();
  assert.equal(cancelled, 1);
  assert.equal(confirmed, 1);
}

// hygiene-ignore single-use -- Keep this named test callback so its focused assertions and TSDoc remain together for failures and maintenance.
/**
 * A title labels the mapped fields group and grid classes replace the preset layout.
 */
function mappedFieldsRenderTitledGrid(): void {
  const markup = renderToStaticMarkup(
    React.createElement(MappedFormFields, {
      data: [{ type: "checkbox", label: "Include metadata", name: "metadata" }],
      title: "Processing Options",
      titleClassName: "text-sm font-medium",
      grid: "grid-cols-1 gap-3",
      className: "custom-grid",
    }),
  );
  const group = markup.match(/<div role="group"[^>]*>/)?.[0];

  assert.ok(group);
  assert.match(group, /aria-labelledby="[^"]+-title"/);
  assert.match(
    markup,
    /<h4 id="[^"]+-title" class="text-sm font-medium">Processing Options<\/h4>/,
  );
  assert.match(markup, /class="grid grid-cols-1 gap-3 custom-grid"/);
}

// hygiene-ignore single-use -- Keep this named test callback so its focused assertions and TSDoc remain together for failures and maintenance.
/**
 * One data object can configure each titled field group and its grid.
 */
function mappedFieldsRenderGroupsFromOneDataObject(): void {
  const markup = renderToStaticMarkup(
    React.createElement(MappedFormFields, {
      data: {
        groups: [
          {
            title: "Include Content",
            fields: [{ type: "checkbox", label: "Text" }],
            grid: "grid-cols-2 gap-3",
          },
          {
            title: "Processing Options",
            fields: [{ type: "checkbox", label: "Flatten" }],
            grid: "grid-cols-1 gap-3",
          },
        ],
      },
    }),
  );

  assert.equal((markup.match(/role="group"/g) ?? []).length, 2);
  assert.match(markup, /Include Content/);
  assert.match(markup, /Processing Options/);
  assert.match(markup, /class="grid grid-cols-2 gap-3"/);
  assert.match(markup, /class="grid grid-cols-1 gap-3"/);
  assert.match(markup, /id="[^"]+-0-0"/);
  assert.match(markup, /id="[^"]+-1-0"/);
}

// hygiene-ignore single-use -- Keep the named case callback so the accessibility contract stays easy to locate in failures.
/**
 * Mapped radio options retain their label association, selected value, and per-option disabled state.
 */
function mappedRadioOptionsKeepStateAndLabelLinks(): void {
  const markup = renderToStaticMarkup(
    React.createElement(MappedFormFields, {
      data: [
        {
          type: "radio",
          id: "delivery",
          name: "delivery",
          label: "Delivery method",
          value: "email",
          options: [
            { value: "email", label: "Email" },
            { value: "post", label: "Post", disabled: true },
          ],
        },
      ],
    }),
  );

  const group = markup.match(/<div[^>]*role="radiogroup"[^>]*>/)?.[0];
  assert.ok(group);
  assert.match(group, /id="delivery"/);
  assert.doesNotMatch(group, /aria-labelledby=/);
  assert.match(
    markup,
    /<label[^>]*for="delivery"[^>]*>Delivery method<\/label>/,
  );
  assert.match(
    markup,
    /<label[^>]*for="delivery-email"[^>]*>[\s\S]*?Email<\/label>/,
  );
  assert.match(
    markup,
    /<label[^>]*for="delivery-post"[^>]*>[\s\S]*?Post<\/label>/,
  );
  assert.match(
    markup,
    /type="radio"[^>]*name="delivery" checked="" value="email"/,
  );
  const disabledRadio = markup.match(
    /<button[^>]*id="delivery-post"[^>]*>/,
  )?.[0];
  assert.ok(disabledRadio);
  assert.match(disabledRadio, /\sdisabled=""/);
}

// hygiene-ignore single-use -- Keep mappedCheckboxAccessibility as a named declaration so its authored TSDoc stays attached. TSDoc: Registers checkbox orientation and generated-label association contracts.
/**
 * Registers checkbox orientation and generated-label association contracts.
 */
function mappedCheckboxAccessibility(): void {
  // ORIENTATION AND FEEDBACK
  // @terra-test-id styling.components.forms.checkbox.default-orientation
  test("mapped checkbox fields remain stacked by default", () =>
    assert.doesNotThrow(defaultCheckboxKeepsLabelBeforeControl));
  // @terra-test-id styling.components.forms.checkbox.horizontal-orientation
  test("horizontal mapped checkbox fields lead with the control and retain feedback associations", () =>
    assert.doesNotThrow(horizontalCheckboxKeepsFeedbackAssociations));

  // GENERATED AND CUSTOM CONTROL IDS
  // @terra-test-id styling.components.forms.checkbox.generated-id
  test("mapped checkbox fields generate an associated id when id and name are omitted", () =>
    assert.doesNotThrow(genCheckboxIdConnectsLabelAndFeedback));
  // @terra-test-id styling.components.forms.checkbox.custom-control
  test("custom mapped controls without id or name do not get a dangling label association", () =>
    assert.doesNotThrow(customControlWithoutIdentityHasNoDanglingLabel));
}

/**
 * Renders a checkbox with both supporting text states for association checks.
 *
 * @param orientation Optional control and label arrangement.
 *
 * @returns Rendered markup for association assertions.
 */
function renderCheckbox(orientation?: "vertical" | "horizontal"): string {
  return renderToStaticMarkup(
    React.createElement(MappedFormFields, {
      data: [
        {
          type: "checkbox",
          id: "terms",
          name: "terms",
          label: "Accept the terms",
          orientation,
          description: "Review the terms before continuing.",
          error: "Acceptance is required.",
        },
      ],
    }),
  );
}

// hygiene-ignore single-use -- Keep defaultCheckboxKeepsLabelBeforeControl as a named declaration so its authored TSDoc stays attached. TSDoc: An omitted orientation uses the vertical layout; its label and Radix control still share.
/**
 * An omitted orientation uses the vertical layout; its label and Radix control
 * still share description and error ids.
 */
function defaultCheckboxKeepsLabelBeforeControl(): void {
  const markup = renderCheckbox();
  const labelIndex = markup.indexOf("<label");
  const checkboxIndex = markup.indexOf('role="checkbox"');

  assert.ok(labelIndex >= 0);
  assert.ok(checkboxIndex >= 0);
  assert.ok(
    labelIndex < checkboxIndex,
    "the label precedes the checkbox by default",
  );
  assert.match(markup, /aria-describedby="terms-description terms-error"/);
  assert.match(markup, /id="terms-description"/);
  assert.match(markup, /id="terms-error" role="alert"/);
}

// hygiene-ignore single-use -- Keep horizontalCheckboxKeepsFeedbackAssociations as a named declaration so its authored TSDoc stays attached. TSDoc: Horizontal placement moves the control before its label without changing the control's feedback.
/**
 * Horizontal placement moves the control before its label without changing the
 * control's feedback associations.
 */
function horizontalCheckboxKeepsFeedbackAssociations(): void {
  const markup = renderCheckbox("horizontal");
  const labelIndex = markup.indexOf("<label");
  const checkboxIndex = markup.indexOf('role="checkbox"');

  assert.ok(labelIndex >= 0);
  assert.ok(checkboxIndex >= 0);
  assert.ok(
    checkboxIndex < labelIndex,
    "the checkbox precedes its label when horizontal",
  );
  assert.match(markup, /aria-describedby="terms-description terms-error"/);
  assert.match(markup, /id="terms-description"/);
  assert.match(markup, /id="terms-error" role="alert"/);
}

// hygiene-ignore single-use -- Keep genCheckboxIdConnectsLabelAndFeedback as a named declaration so its authored TSDoc stays attached. TSDoc: When id and name are absent, one generated id connects the label, checkbox, description, and error.
/**
 * When id and name are absent, one generated id connects the label, checkbox,
 * description, and error.
 */
function genCheckboxIdConnectsLabelAndFeedback(): void {
  const markup = renderToStaticMarkup(
    React.createElement(MappedFormFields, {
      data: [
        {
          type: "checkbox",
          label: "Accept the terms",
          orientation: "horizontal",
          description: "Review the terms before continuing.",
          error: "Acceptance is required.",
        },
      ],
    }),
  );
  const checkbox = markup.match(/<button[^>]*role="checkbox"[^>]*>/)?.[0];
  const labelFor = markup
    .match(/<label[^>]*>/)?.[0]
    ?.match(/\sfor="([^"]+)"/)?.[1];
  const checkboxId = checkbox?.match(/\sid="([^"]+)"/)?.[1];

  assert.ok(labelFor, "the generated label has a for attribute");
  assert.ok(checkboxId, "the generated checkbox has an id");
  assert.equal(labelFor, checkboxId);
  assert.ok(
    checkbox?.includes(
      `aria-describedby="${checkboxId}-description ${checkboxId}-error"`,
    ),
    "the generated checkbox id scopes its description and error associations",
  );
  assert.ok(markup.includes(`id="${checkboxId}-description"`));
  assert.ok(markup.includes(`id="${checkboxId}-error" role="alert"`));
}

// hygiene-ignore single-use -- Keep customControlWithoutIdentityHasNoDanglingLabel as a named declaration so its authored TSDoc stays attached. TSDoc: A custom ReactNode control has no discoverable id, so its label must not point to an element that.
/**
 * A custom ReactNode control has no discoverable id, so its label must not point
 * to an element that does not exist.
 */
function customControlWithoutIdentityHasNoDanglingLabel(): void {
  const markup = renderToStaticMarkup(
    React.createElement(MappedFormFields, {
      data: [
        {
          label: "Download the template",
          control: React.createElement(
            "button",
            { type: "button" },
            "Download",
          ),
        },
      ],
    }),
  );
  const label = markup.match(/<label[^>]*>/)?.[0];
  const button = markup.match(/<button[^>]*>/)?.[0];

  assert.ok(label);
  assert.ok(button);
  assert.doesNotMatch(label, /\sfor="[^"]+"/);
  assert.doesNotMatch(button, /\sid="[^"]+"/);
}
