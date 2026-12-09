import type {
  ButtonVariant,
  CardProps,
  InputProps,
  UiComboboxOption,
} from "../../src/components/ui/types.js";

// These assignments are compile-time tests. `pnpm run hygiene:all` includes
// tests/**/*.ts in its strict TypeScript project.
const navigationVariant: ButtonVariant = "dashboard-nav";
const specializedVariant: ButtonVariant = "ghost-destructive";
const divCard: CardProps = { children: "Details", collapsible: true };
const linkedCard: CardProps = { href: "/details", target: "_blank" };
const input: InputProps = { prefix: "$", setValueAs: (value) => Number(value) };
const option: UiComboboxOption = { value: "one", label: "One", score: 1 };

void [
  navigationVariant,
  specializedVariant,
  divCard,
  linkedCard,
  input,
  option,
];

// @ts-expect-error href selects the anchor contract and cannot be omitted.
const missingAnchorHref: CardProps = { target: "_blank" };
// @ts-expect-error the native size attribute is replaced by the UI size contract.
const invalidInputSize: InputProps = { size: "large" };
const invalidOptionMetadata: UiComboboxOption = {
  value: "one",
  label: "One",
  // @ts-expect-error option metadata is limited to scalar or renderable values.
  score: { nested: true },
};

void [missingAnchorHref, invalidInputSize, invalidOptionMetadata];
