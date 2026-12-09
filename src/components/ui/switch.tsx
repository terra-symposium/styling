/**
 * src/components/ui/switch.tsx
 * https://ui.shadcn.com/docs/components/switch
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { cn } from "../../lib/cn.js";

// COMPONENTS
import * as React from "react";
import * as SwitchPrimitives from "@radix-ui/react-switch";

// DATA
import { INTERACTIVE_CONTROL_VARIANTS } from "./variants.js";
const SWITCH_THUMB_CLASSES =
  "pointer-events-none block size-4 rounded-full bg-primary-1 shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0";


/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

// hygiene-ignore single-use -- Keep renderSwitch as a named declaration so its authored TSDoc stays attached. TSDoc: Renders the switch root and exposes an indeterminate state accessibly.
/**
 * Renders the switch root and exposes an indeterminate state accessibly.
 *
 * @param switchProps - Root attributes, current checked state, and classes.
 * @param ref - Ref forwarded to the Radix switch root.
 *
 * @return A styled Radix switch with an explicit mixed state when needed.
 */
// @terra-test-source styling.components.ui.switch.state
function renderSwitch(
  switchProps: Omit<
    React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>,
    "checked"
  > & {
    checked?: boolean | null;
  },
  ref: React.ForwardedRef<React.ElementRef<typeof SwitchPrimitives.Root>>,
): React.JSX.Element {
  const { className, checked, ...props } = switchProps;
  const indeterminate = checked === null || checked === undefined;
  return (
    <SwitchPrimitives.Root
      className={cn(
        "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors",
        INTERACTIVE_CONTROL_VARIANTS(),
        "data-[state=checked]:bg-primary-9 data-[state=unchecked]:bg-primary-3",
        indeterminate && "!bg-primary-6",
        className,
      )}
      data-indeterminate={indeterminate ? "true" : undefined}
      aria-checked={indeterminate ? "mixed" : checked}
      checked={checked ?? false}
      {...props}
      ref={ref}
    >
      <SwitchPrimitives.Thumb
        className={cn(SWITCH_THUMB_CLASSES, indeterminate && "!translate-x-2")}
      />
    </SwitchPrimitives.Root>
  );
}

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  Omit<
    React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>,
    "checked"
  > & { checked?: boolean | null }
>(renderSwitch);


// hygiene-ignore single-use -- Keep renderSwitchThumb as a named declaration so its authored TSDoc stays attached. TSDoc: Renders the switch thumb with the shared sliding transition.
/**
 * Renders the switch thumb with the shared sliding transition.
 *
 * @param thumbProps - Native Radix thumb attributes and optional classes.
 * @param ref - Ref forwarded to the Radix thumb element.
 *
 * @return The styled sliding switch thumb.
 */
// @terra-test-source styling.components.ui.switch.thumb
function renderSwitchThumb(
  thumbProps: React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Thumb>,
  ref: React.ForwardedRef<React.ElementRef<typeof SwitchPrimitives.Thumb>>,
): React.JSX.Element {
  const { className, ...props } = thumbProps;
  return (
    <SwitchPrimitives.Thumb
      ref={ref}
      className={cn(SWITCH_THUMB_CLASSES, className)}
      {...props}
    />
  );
}

const SwitchThumb = Object.assign(
  React.forwardRef<
    React.ElementRef<typeof SwitchPrimitives.Thumb>,
    React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Thumb>
  >(renderSwitchThumb),
  {
    displayName: SwitchPrimitives.Thumb.displayName,
  },
);
Switch.displayName = "Switch";
/**
 * @docsId switch
 * @docsUseWhen Use for an immediate on/off setting and give it a label.
 * @docsDont Avoid a checkbox restyled to look like a switch; use Switch for its shared styling and behavior.
 */
export { Switch, SwitchThumb };
