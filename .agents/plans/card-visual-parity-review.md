# Card visual parity review

`codex/salesphere-shared-components` commit `02b4fbc` proposes a visual redesign of the Card family: flex-column layout, new rounded borders and hover rings, size-based CSS spacing, and revised image/header/footer geometry. It edits the removed `src/styles/ui-base.css` and an earlier Card implementation.

Current `src/components/ui/card.tsx` uses `CardRender`, `cardPadding`, and the current slot API. `tests/ui/card.test.ts` checks the current `primary-tonal` default and size-specific padding. Those source and markup checks establish the current contract, but do not show rendered visual parity with the old redesign.

Keep the source branch and commit `02b4fbc` pending user input or a screenshot-led comparison of the current and proposed Card designs. Do not port its visual changes based on source similarity alone.
