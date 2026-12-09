/** Tests the public React Hook Form adapters and their generated accessibility links. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  useOptionalFormCtx as useOptionalFormContext,
} from "@terra-symposium/styling/ui/terra-original";

function ContextProbe(): React.JSX.Element {
  const context = useOptionalFormContext();
  return <output>{context ? "connected" : "standalone"}</output>;
}

function ContextHarness(): React.JSX.Element {
  const form = useForm();
  return (
    <Form {...form}>
      <ContextProbe />
    </Form>
  );
}

function FormHarness(): React.JSX.Element {
  const form = useForm({ defaultValues: { email: "person@example.com" } });
  return (
    <Form {...form}>
      <form>
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <input {...field} />
              </FormControl>
              <FormDescription>Used for account updates.</FormDescription>
              <FormMessage>Fallback error</FormMessage>
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
}

// @terra-test-id styling.components.ui.form.optional-context
test("optional form context reports standalone and provider states", () => {
  assert.equal(
    renderToStaticMarkup(<ContextProbe />),
    "<output>standalone</output>",
  );
  assert.equal(
    renderToStaticMarkup(<ContextHarness />),
    "<output>connected</output>",
  );
});

// @terra-test-id styling.components.ui.form.field-context
// @terra-test-id styling.components.ui.form.field-controller
// @terra-test-id styling.components.ui.form.item
// @terra-test-id styling.components.ui.form.label
// @terra-test-id styling.components.ui.form.control
// @terra-test-id styling.components.ui.form.description
// @terra-test-id styling.components.ui.form.message
test("form field wrappers connect labels, controls, descriptions, and fallback feedback", () => {
  const markup = renderToStaticMarkup(<FormHarness />);
  const inputId = markup.match(/<input[^>]* id="([^"]+)"/u)?.[1];
  assert.ok(inputId);
  assert.equal((markup.match(/<form(?:\s|>)/gu) ?? []).length, 1);
  assert.match(
    markup,
    new RegExp(`<label[^>]* for="${inputId}"[^>]*>Email<\\/label>`, "u"),
  );
  assert.match(
    markup,
    new RegExp(
      `<input[^>]*id="${inputId}"[^>]*aria-describedby="${inputId.replace(/-form-item$/u, "")}-form-item-description"[^>]*aria-invalid="false"`,
      "u",
    ),
  );
  assert.match(
    markup,
    /<p id="[^"]+-form-item-description"[^>]*>Used for account updates\.<\/p>/u,
  );
  assert.match(
    markup,
    /<p id="[^"]+-form-item-message" role="alert" aria-live="polite"[^>]*>Fallback error<\/p>/u,
  );
});
