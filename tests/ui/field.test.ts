/**
 * tests/ui/field.test.ts
 */
/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@terra-symposium/styling/ui";

/*//////////////////////////////////////////////////
TESTS
//////////////////////////////////////////////////*/

// @terra-test-id styling.components.field.orientation-and-props
test("public Field applies the default and requested orientation and forwards div props", () => {
  const vertical = renderToStaticMarkup(
    React.createElement(Field, { id: "vertical-field", "data-invalid": true }),
  );
  const horizontal = renderToStaticMarkup(
    React.createElement(Field, {
      id: "horizontal-field",
      orientation: "horizontal",
      "aria-label": "Details",
    }),
  );

  assert.match(
    vertical,
    /^<div role="group" data-slot="field" data-orientation="vertical" class="[^"]*flex-col[^"]*" id="vertical-field" data-invalid="true"><\/div>$/,
  );
  assert.match(
    horizontal,
    /^<div role="group" data-slot="field" data-orientation="horizontal" class="[^"]*flex-row[^"]*" id="horizontal-field" aria-label="Details"><\/div>$/,
  );
});

// @terra-test-id styling.components.field.label-description
test("public FieldLabel and FieldDescription retain semantic slots and forward props", () => {
  const label = renderToStaticMarkup(
    React.createElement(
      FieldLabel,
      { htmlFor: "email", id: "email-label", className: "custom-label" },
      "Email address",
    ),
  );
  const description = renderToStaticMarkup(
    React.createElement(
      FieldDescription,
      { id: "email-help", "aria-live": "polite", className: "custom-help" },
      "Used for receipts",
    ),
  );

  assert.match(label, /^<label[^>]*>Email address<\/label>$/);
  assert.match(label, /\sfor="email"/);
  assert.match(label, /\sid="email-label"/);
  assert.match(label, /\sdata-slot="field-label"/);
  assert.match(label, /\sclass="[^"]*custom-label"/);
  assert.match(description, /^<p[^>]*>Used for receipts<\/p>$/);
  assert.match(description, /\sdata-slot="field-description"/);
  assert.match(description, /\sid="email-help"/);
  assert.match(description, /\saria-live="polite"/);
  assert.match(description, /\sclass="[^"]*custom-help"/);
});

// @terra-test-id styling.components.field.error-states
test("public FieldError handles empty, explicit, unique, and multiple messages", () => {
  assert.equal(renderToStaticMarkup(React.createElement(FieldError, {})), "");
  assert.equal(
    renderToStaticMarkup(
      React.createElement(FieldError, {
        errors: [{ message: "Required" }, { message: "Required" }],
        id: "email-error",
      }),
    ),
    '<div role="alert" data-slot="field-error" class="text-sm font-normal text-red-700" id="email-error">Required</div>',
  );
  assert.equal(
    renderToStaticMarkup(
      React.createElement(FieldError, {
        errors: [{ message: "Required" }],
        children: "Use a valid address",
      }),
    ),
    '<div role="alert" data-slot="field-error" class="text-sm font-normal text-red-700">Use a valid address</div>',
  );

  const multiple = renderToStaticMarkup(
    React.createElement(FieldError, {
      errors: [
        { message: "Required" },
        { message: "Invalid format" },
        { message: "Required" },
      ],
    }),
  );
  assert.match(
    multiple,
    /^<div role="alert" data-slot="field-error" class="[^"]*"><ul class="ml-4 flex list-disc flex-col gap-1"><li>Required<\/li><li>Invalid format<\/li><\/ul><\/div>$/,
  );
});
