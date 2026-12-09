/**
 * tests/ui/radio-group.test.tsx
 * Covers the public radio group, item, card, and indicator rendering contracts.
 */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { it } from "node:test";
import {
  RadioGroup,
  RadioGroupCard,
  RadioGroupIndicator,
  RadioGroupItem,
} from "../../src/components/ui/index.js";

type ForwardRenderer = {
  render: (
    props: Record<string, unknown>,
    ref: React.ForwardedRef<unknown>,
  ) => React.ReactElement;
};

// @terra-test-id styling.components.ui.radio-group.render
// @terra-test-id styling.components.ui.radio-group.item
// @terra-test-id styling.components.ui.radio-group.indicator
it("renders an accessible group with controlled selection and caller attributes", () => {
  const markup = renderToStaticMarkup(
    <RadioGroup
      aria-label="Delivery method"
      value="email"
      className="group-extra"
      data-testid="delivery"
    >
      <RadioGroupItem
        value="email"
        aria-label="Email"
        variant="secondary"
        data-option="email"
      />
      <RadioGroupItem value="post" aria-label="Post" disabled />
    </RadioGroup>,
  );
  const group = markup.match(/<div[^>]*data-slot="radio-group"[^>]*>/u)?.[0];
  assert.ok(group);
  assert.match(group, /role="radiogroup"/u);
  assert.match(group, /aria-label="Delivery method"/u);
  assert.match(group, /data-testid="delivery"/u);
  assert.match(group, /group-extra/u);
  assert.match(
    markup,
    /role="radio"[^>]*aria-checked="true"[^>]*data-option="email"/u,
  );
  assert.match(markup, /border-secondary-7/u);
  const indicator = (RadioGroupIndicator as ForwardRenderer).render(
    { className: "indicator-extra", "data-testid": "selection-indicator" },
    null,
  );
  assert.equal(indicator.props["data-slot"], "radio-group-indicator");
  assert.match(
    String(indicator.props.className),
    /flex items-center justify-center/u,
  );
  assert.match(String(indicator.props.className), /indicator-extra/u);
  assert.equal(indicator.props["data-testid"], "selection-indicator");
  assert.match(markup, /aria-checked="false"[^>]*disabled=""/u);
});

// @terra-test-id styling.components.ui.radio-group.card
it("renders radio cards with each treatment, size, and forwarded props", () => {
  const markup = renderToStaticMarkup(
    <RadioGroup aria-label="Answer" defaultValue="correct">
      <RadioGroupCard
        value="correct"
        variant="correct"
        size="lg"
        className="card-extra"
        data-answer="correct"
      >
        Correct answer
      </RadioGroupCard>
      <RadioGroupCard value="other" variant="incorrect" size="xs">
        Other answer
      </RadioGroupCard>
    </RadioGroup>,
  );
  assert.match(
    markup,
    /role="radio"[^>]*aria-checked="true"[^>]*data-answer="correct"/u,
  );
  assert.match(markup, /data-state="checked"[^>]*class=/u);
  assert.ok(markup.includes("p-4"));
  assert.ok(markup.includes("ring-emerald-700"));
  assert.ok(markup.includes("card-extra"));
  assert.match(markup, /Correct answer/u);
  assert.ok(markup.includes("p-2"));
  assert.ok(markup.includes("ring-rose-700"));
  assert.match(markup, /Other answer/u);
});
