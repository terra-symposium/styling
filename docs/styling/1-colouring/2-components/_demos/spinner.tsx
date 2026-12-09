/**
 * docs/styling/1-colouring/2-components/_demos/spinner.tsx
 * Shows the spinner component in the shared Styling gallery.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// COMPONENTS
import * as React from "react";

// DATA
import * as UI from "../../../../../src/components/ui/index.js";

/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

// hygiene-ignore single-use -- Keep this named React component boundary in the eager demo registry; stable component identity preserves hook ownership and reconciliation state.
/**
 * Renders the spinner component example.
 *
 * @return Renders the example and returns its React element.
 */
function SpinnerDemo(): React.JSX.Element {
  return <UI.Spinner aria-label="Loading" />;
}
export default SpinnerDemo;

export const exampleCode =
  "import { Spinner } from '@terra-symposium/styling/ui';\n\n<Spinner aria-label='Loading' />";
