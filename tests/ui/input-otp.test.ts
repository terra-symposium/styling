/** Tests public InputOTP layout, slot state, and separator semantics. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { OTPInputContext } from "input-otp";
import test from "node:test";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@terra-symposium/styling/ui";

// @terra-test-id styling.components.ui.input-otp.root
test("InputOTP forwards its value contract and separates input from container classes", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      InputOTP,
      {
        maxLength: 4,
        value: "12",
        containerClassName: "custom-container",
        className: "custom-input",
        "aria-label": "Verification code",
      },
      React.createElement(
        InputOTPGroup,
        null,
        React.createElement(InputOTPSlot, { index: 0 }),
        React.createElement(InputOTPSlot, { index: 1 }),
      ),
    ),
  );
  assert.match(
    markup,
    /class="[^"]*flex h-12 items-center gap-4[^"]*custom-container"/u,
  );
  assert.match(markup, /aria-label="Verification code"/u);
  assert.match(markup, /maxLength="4"/u);
  assert.match(markup, /value="12"/u);
  assert.match(
    markup,
    /class="[^"]*font-bold outline-none disabled:cursor-not-allowed custom-input"/u,
  );
});

// @terra-test-id styling.components.ui.input-otp.group
test("InputOTPGroup keeps its slot layout and forwards caller attributes", () => {
  const markup = renderToStaticMarkup(
    React.createElement(InputOTPGroup, {
      className: "custom-group",
      "data-testid": "otp-group",
    }),
  );
  assert.match(
    markup,
    /^<div class="group flex size-full items-center custom-group" data-testid="otp-group"><\/div>$/u,
  );
});

// @terra-test-id styling.components.ui.input-otp.slot
test("InputOTPSlot renders context character and active fake caret state", () => {
  const markup = renderToStaticMarkup(
    React.createElement(
      OTPInputContext.Provider,
      {
        value: {
          slots: [
            {
              char: "7",
              hasFakeCaret: true,
              isActive: true,
              placeholderChar: null,
            },
          ],
          isFocused: true,
          isHovering: false,
        },
      },
      React.createElement(InputOTPSlot, {
        index: 0,
        className: "custom-slot",
        "data-testid": "otp-slot",
      }),
    ),
  );
  assert.match(
    markup,
    /^<div class="[^"]*ring-2 ring-primary-6 custom-slot" data-testid="otp-slot">7<div class="pointer-events-none absolute inset-0 flex items-center justify-center"><div class="h-4 w-px animate-blink bg-primary-12 duration-1000"><\/div><\/div><\/div>$/u,
  );
});

// @terra-test-id styling.components.ui.input-otp.separator
test("InputOTPSeparator exposes a separator role and keeps its dot decorative", () => {
  const markup = renderToStaticMarkup(
    React.createElement(InputOTPSeparator, {
      className: "custom-separator",
      "aria-label": "Code group break",
    }),
  );
  assert.match(
    markup,
    /^<div role="separator" class="custom-separator" aria-label="Code group break"><svg[^>]*aria-hidden="true"[^>]*>/u,
  );
});
