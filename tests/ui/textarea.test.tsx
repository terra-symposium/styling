/** Tests the public Textarea renderer and its native ref/change/blur adapters. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import { Textarea } from "@terra-symposium/styling/ui";

type TextareaElement = React.ReactElement<
  React.ComponentProps<"textarea">,
  "textarea"
>;
type TextareaRender = (
  props: React.ComponentProps<typeof Textarea>,
  ref: React.Ref<HTMLTextAreaElement>,
) => TextareaElement;
const renderTextarea = (Textarea as unknown as { render: TextareaRender })
  .render;

// @terra-test-id styling.components.ui.textarea.render
// @terra-test-id styling.components.ui.textarea.ref
// @terra-test-id styling.components.ui.textarea.change
// @terra-test-id styling.components.ui.textarea.blur
test("Textarea renders public form-control props and delegates ref, change, and blur", () => {
  const events: string[] = [];
  const elementRef = { current: null as HTMLTextAreaElement | null };
  let rendered: TextareaElement | undefined;
  const props: React.ComponentProps<typeof Textarea> = {
    "aria-describedby": "bio-help",
    className: "custom-area",
    onBlur: () => events.push("caller-blur"),
    onChange: () => events.push("caller-change"),
    name: "bio",
    placeholder: "Write a biography",
    size: "lg",
  };
  const Capture = (): React.JSX.Element => {
    rendered = renderTextarea(props, elementRef);
    return rendered;
  };
  const markup = renderToStaticMarkup(React.createElement(Capture));

  assert.match(markup, /^<textarea[^>]*name="bio"/u);
  assert.match(markup, /data-slot="textarea"/u);
  assert.match(markup, /aria-describedby="bio-help"/u);
  assert.match(markup, /placeholder="Write a biography"/u);
  assert.match(markup, /min-h-\[80px\]/u);
  assert.match(markup, /text-lg/u);
  assert.match(markup, /custom-area/u);
  assert.ok(rendered, "the public renderer returns a textarea element");

  const attachRef = rendered.props.ref;
  assert.equal(typeof attachRef, "function");
  const attached = {} as HTMLTextAreaElement;
  (attachRef as (element: HTMLTextAreaElement | null) => void)(attached);
  assert.equal(elementRef.current, attached);
  (attachRef as (element: HTMLTextAreaElement | null) => void)(null);
  assert.equal(elementRef.current, null);

  rendered.props.onChange?.({
    currentTarget: {},
  } as React.ChangeEvent<HTMLTextAreaElement>);
  rendered.props.onBlur?.({
    currentTarget: {},
  } as React.FocusEvent<HTMLTextAreaElement>);
  assert.deepEqual(events, ["caller-change", "caller-blur"]);
});
