/** Tests the public Marquee row output and deterministic repeated terms. */

import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import { Marquee } from "@terra-symposium/styling/ui/terra-original";

test("Marquee renders accessible repeated rows with stable terms and animation settings", () => {
  const render = () =>
    renderToStaticMarkup(
      <Marquee
        rows={2}
        terms={["alpha", "beta", "gamma"]}
        separator=" / "
        pauseOnClick
        pauseOnHover
        reverse
        alternate
        size="sm"
        duration={1000}
        ease
      />,
    );
  const markup = render();
  const rows = markup.match(/<div class="[^"]*" role="button"/gu) ?? [];
  assert.equal(rows.length, 2);
  assert.match(
    markup,
    /role="button" tabindex="0" aria-label="Hold to pause marquee row 1" aria-pressed="false"/u,
  );
  assert.match(markup, /group-hover:\[animation-play-state:paused\]/u);
  assert.match(markup, /animation:styling-marquee-slide 6880ms/u);
  assert.match(markup, /cubic-bezier\(0\.46,0\.03,0\.52,0\.96\)/u);
  assert.equal((markup.match(/data-marquee-item="true"/gu) ?? []).length, 32);
  assert.match(
    markup,
    /alpha \/ beta \/ gamma|beta \/ alpha \/ gamma|gamma \/ beta \/ alpha/u,
  );
  assert.equal(render(), markup);
});

test("Marquee can render a decorative row without interactive button semantics", () => {
  const markup = renderToStaticMarkup(
    <Marquee rows={1} terms={["news"]} pauseOnClick={false} />,
  );
  assert.match(markup, /aria-hidden="true"/u);
  assert.doesNotMatch(markup, /role="button"|aria-label="Hold to pause/u);
});
