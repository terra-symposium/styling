/**
 * src/components/ui/password-input.tsx
 * https://ui.shadcn.com/docs/components/input
 * Password input with an accessible visibility toggle.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { cn } from "../../lib/cn.js";

// COMPONENTS
import * as React from "react";
import { Button } from "./button.js";
import { Input } from "./input.js";
import { View as ViewIcon, ViewOff as ViewOffIcon } from "@carbon/icons-react";

// TYPES
import type { InputProps } from "./types.js";

/*//////////////////////////////////////////////////
TYPES
//////////////////////////////////////////////////*/

/**
 * Native input props accepted by the password field, excluding its fixed type.
 */
type PasswordInputProps = Omit<InputProps, "type">;


/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

// hygiene-ignore single-use -- Keep renderPasswordInput as a named declaration so its authored TSDoc stays attached. TSDoc: Renders a password input and its accessible visibility toggle.
// @terra-test-source styling.components.ui.password-input.render
/**
 * Renders a password input and its accessible visibility toggle.
 *
 * @param inputProps - Native input attributes and optional Styling classes.
 * @param ref - Ref forwarded to the underlying input element.
 *
 * @return A password input with a show or hide control.
 */
// @terra-test-source styling.components.ui.password-input.render
function renderPasswordInput(
  inputProps: PasswordInputProps,
  ref: React.ForwardedRef<HTMLInputElement>,
): React.JSX.Element {
  const { className, ...props } = inputProps;
  const [visible, setVisible] = React.useState(false);
  const label = visible ? "Hide password" : "Show password";

  // hygiene-ignore single-use -- Keep invertVisibility as a named declaration so its authored TSDoc stays attached. TSDoc: Returns the opposite visibility state for React's state updater.
  /**
   * Returns the opposite visibility state for React's state updater.
   *
   * @param curr - Current visibility state of the password text.
   *
   * @return The visibility state to apply next.
   */
  // @terra-test-source styling.components.ui.password-input.invert-visibility
  function invertVisibility(curr: boolean): boolean {
    return !curr;
  }

  // hygiene-ignore single-use -- Keep toggleVisibility as a named declaration so its authored TSDoc stays attached. TSDoc: Toggles whether password characters are visible.
  /**
   * Toggles whether password characters are visible.
   *
   * @return Nothing; the input visibility state is inverted.
   */
  // @terra-test-source styling.components.ui.password-input.toggle-visibility
  function toggleVisibility(): void {
    setVisible(invertVisibility);
  }
  return (
    <div className="relative flex items-center">
      <Input
        {...props}
        ref={ref}
        type={visible ? "text" : "password"}
        className={cn("pr-10", className)}
      />
      <Button
        aria-label={label}
        aria-pressed={visible}
        className="absolute right-1 size-8 text-primary-11 hover:text-primary-12"
        onClick={toggleVisibility}
        title={label}

        variant="ghost"
        size="icon-sm"
      >
        {visible ? (
          <ViewOffIcon aria-hidden="true" />
        ) : (
          <ViewIcon aria-hidden="true" />
        )}
        <span className="sr-only">{label}</span>
      </Button>
    </div>
  );
}

/**
 * Renders a password input with a visible/redacted toggle.
 *
 * @param inputProps - Native input attributes and optional Styling classes.
 * @param ref - Ref forwarded to the underlying input element.
 *
 * @return A password input with a show or hide control.
 * @docsId password-input
 * @docsUseWhen The visibility button is keyboard reachable and announces its current action.
 * @docsDont Avoid a password input with an ad hoc visibility toggle; use PasswordInput for its shared styling and behavior.
 */
export const PasswordInput = React.forwardRef<
  HTMLInputElement,
  PasswordInputProps
>(renderPasswordInput);
PasswordInput.displayName = "PasswordInput";
