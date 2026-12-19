/** Tests Input rendering, React Hook Form registration, and native adapters. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { useForm } from "react-hook-form";
import test from "node:test";
import { Form, Input } from "@terra-symposium/styling/ui";

type InputProps = React.ComponentProps<typeof Input>;
type InputRenderer = (
  props: InputProps,
  ref: React.Ref<HTMLInputElement>,
) => React.ReactElement;
const renderInput = (Input as unknown as { render: InputRenderer }).render;

// @terra-test-id styling.components.ui.input.render
test("Input preserves native props and renders icon, adornment, and clear states", () => {
  const plain = renderToStaticMarkup(
    React.createElement(Input, {
      name: "search",
      type: "search",
      placeholder: "Find a page",
      className: "custom-input",
      "aria-label": "Search pages",
    }),
  );
  assert.match(plain, /<input[^>]*type="search"[^>]*name="search"/u);
  assert.match(plain, /data-slot="input"/u);
  assert.match(plain, /placeholder="Find a page"/u);
  assert.match(plain, /aria-label="Search pages"/u);
  assert.match(plain, /custom-input/u);

  const iconOnly = renderToStaticMarkup(
    React.createElement(Input, {
      icon: React.createElement("span", null, "⌕"),
      "aria-label": "Search",
    }),
  );
  assert.match(iconOnly, /relative flex items-center/u);
  assert.match(iconOnly, /pointer-events-none absolute left-3/u);
  assert.match(iconOnly, /pl-10/u);

  const composed = renderToStaticMarkup(
    React.createElement(Input, {
      prefix: "@",
      suffix: ".example",
      onClear() {},
      value: " account ",
    }),
  );
  assert.match(composed, /<span[^>]*>@<\/span>/u);
  assert.match(composed, /<span[^>]*>\.example<\/span>/u);
  assert.match(composed, />Clear<\/button>/u);
  assert.match(composed, /pr-16/u);
  const interactiveSuffix = renderToStaticMarkup(
    React.createElement(Input, {
      suffixInteractive: true,
      suffix: React.createElement("button", { type: "button" }, "Speak"),
    }),
  );
  assert.match(interactiveSuffix, /<button[^>]*>Speak<\/button>/u);
  assert.doesNotMatch(
    interactiveSuffix,
    /pointer-events-none flex shrink-0 items-center px-3/u,
  );
  assert.match(
    renderToStaticMarkup(
      React.createElement(Input, { onClear() {}, value: "   " }),
    ),
    /<input[^>]*data-slot="input"/u,
  );
  assert.doesNotMatch(
    renderToStaticMarkup(
      React.createElement(Input, { onClear() {}, value: "   " }),
    ),
    />Clear<\/button>/u,
  );
});

// @terra-test-id styling.components.ui.input.adapters
test("Input normalizes registered values and forwards form refs, events, and clear updates", () => {
  const events: string[] = [];
  const normalizedHiddenValues: string[] = [];
  const registrations = new Map<
    string,
    {
      options?: { setValueAs?: (value: unknown) => unknown };
      element?: React.ReactElement<React.ComponentProps<"input">, "input">;
    }
  >();
  const setValueCalls: unknown[][] = [];
  const forwardedRef = { current: null as HTMLInputElement | null };
  const functionRefValues: (HTMLInputElement | null)[] = [];
  const propsByName: Record<string, InputProps> = {
    quantity: {
      name: "quantity",
      type: "number",
      onBlur: () => events.push("caller-blur"),
    },
    metadata: {
      name: "metadata",
      type: "hidden",
      setValueAs: (value) => {
        normalizedHiddenValues.push(value);
        return `converted:${value}`;
      },
    },
    controlled: {
      name: "controlled",
      onChange: () => events.push("controlled-change"),
    },
    upload: { name: "upload", type: "file" },
    clearable: {
      name: "clearable",
      value: " Ada ",
      prefix: "@",
      onClear: () => events.push("caller-clear"),
    },
  };

  function CaptureInputs(): React.JSX.Element {
    for (const [name, props] of Object.entries(propsByName)) {
      const ref =
        name === "quantity"
          ? forwardedRef
          : name === "metadata"
            ? (element: HTMLInputElement | null) =>
                functionRefValues.push(element)
            : null;
      const element = renderInput(props, ref);
      if (element.type === "input")
        registrations.set(name, {
          ...registrations.get(name),
          element: element as React.ReactElement<
            React.ComponentProps<"input">,
            "input"
          >,
        });
      if (name === "clearable")
        registrations.set(name, { ...registrations.get(name), element });
    }
    return React.createElement(React.Fragment);
  }

  function WithForm(): React.JSX.Element {
    const methods = useForm();
    const originalRegister = methods.register.bind(methods);
    methods.register = ((name, options) => {
      const registration = originalRegister(name, options);
      registrations.set(String(name), { options });
      return {
        ...registration,
        ref: (element) =>
          events.push(
            `${String(name)}:form-ref:${element ? "mount" : "unmount"}`,
          ),
        onChange: () => events.push(`${String(name)}:form-change`),
        onBlur: () => events.push(`${String(name)}:form-blur`),
      };
    }) as typeof methods.register;
    methods.setValue = ((...args: unknown[]) =>
      setValueCalls.push(args)) as typeof methods.setValue;
    return React.createElement(
      Form,
      methods,
      React.createElement(CaptureInputs),
    );
  }

  renderToStaticMarkup(React.createElement(WithForm));

  const quantityRegistration = registrations.get("quantity");
  assert.equal(quantityRegistration?.options?.setValueAs?.("12"), 12);
  assert.equal(quantityRegistration?.options?.setValueAs?.(""), null);
  assert.ok(
    Number.isNaN(quantityRegistration?.options?.setValueAs?.("invalid")),
  );
  assert.equal(
    registrations.get("metadata")?.options?.setValueAs?.({ id: 7 }),
    'converted:{"id":7}',
  );
  assert.deepEqual(normalizedHiddenValues, ['{"id":7}']);
  assert.equal(
    registrations.get("controlled")?.options,
    undefined,
    "caller-controlled onChange bypasses form registration",
  );
  assert.equal(
    registrations.get("upload")?.options,
    undefined,
    "file inputs are not registered by this text-input adapter",
  );
  const hidden = registrations.get("metadata")?.element;
  assert.ok(hidden);
  const attachHiddenRef = hidden.props.ref as (
    element: HTMLInputElement | null,
  ) => void;
  const hiddenElement = {} as HTMLInputElement;
  attachHiddenRef(hiddenElement);
  attachHiddenRef(null);
  assert.deepEqual(functionRefValues, [hiddenElement, null]);

  const quantity = quantityRegistration?.element;
  assert.ok(quantity);
  const attachRef = quantity.props.ref as (
    element: HTMLInputElement | null,
  ) => void;
  const element = {} as HTMLInputElement;
  attachRef(element);
  attachRef(null);
  assert.equal(forwardedRef.current, null);
  quantity.props.onChange?.({
    currentTarget: { value: "13" },
  } as React.ChangeEvent<HTMLInputElement>);
  quantity.props.onBlur?.({
    currentTarget: { value: "13" },
  } as React.FocusEvent<HTMLInputElement>);
  assert.deepEqual(events.slice(2, 7), [
    "quantity:form-ref:mount",
    "quantity:form-ref:unmount",
    "quantity:form-change",
    "quantity:form-blur",
    "caller-blur",
  ]);

  const controlled = registrations.get("controlled")?.element;
  assert.ok(controlled);
  controlled.props.onChange?.({
    currentTarget: { value: "custom" },
  } as React.ChangeEvent<HTMLInputElement>);
  assert.equal(events.at(-1), "controlled-change");

  const clearable = registrations.get("clearable")?.element;
  assert.ok(clearable);
  const clearButton = React.Children.toArray(clearable.props.children).at(
    -1,
  ) as React.ReactElement<{ onClick?: () => void }>;
  clearButton.props.onClick?.();
  assert.equal(setValueCalls.length, 1);
  assert.equal(setValueCalls[0]?.[0], "clearable");
  assert.equal(setValueCalls[0]?.[1], "");
  assert.deepEqual(setValueCalls[0]?.[2], {
    shouldDirty: true,
    shouldTouch: true,
    shouldValidate: true,
  });
  assert.equal(events.at(-1), "caller-clear");
});
